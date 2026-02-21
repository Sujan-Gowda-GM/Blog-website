import axios from "axios";
import React, { useContext, useEffect } from "react";
import MyContext from "../Mycontext";
import { Link, useNavigate } from "react-router-dom";
import "../PostList.css"; 

const PostList = () => {
  const { val, setVal, handlePost, readBlog } = useContext(MyContext);
  const navigate = useNavigate();

  function deletePost(item) {
    if (item) {
      axios
        .delete(`http://localhost:4000/posts/${item.id}`)
        .then(() => {
          axios.get("http://localhost:4000/posts").then((result) => {
            setVal(result.data);
            
          });
        })
        .catch(() => {
          alert("Failed to delete post");
        });
    }
  }

  useEffect(() => {
    axios
      .get("http://localhost:4000/posts")
      .then((result) => {
        setVal(result.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="logo">My Blog</div>
        <div className="btns">
          <div>
          <Link to="/add">
            <button className="add-btn">+ Add New Post</button>
          </Link>
        </div>
        <div>
          <Link to={"/login"}><button className="logout-btn">Logout</button></Link>
        </div>
        </div>
        
      </nav>

      <div className="post-container">
        {val.length === 0 ? (
          <p className="loading">Loading posts...</p>
        ) : (
          val.map((item) => (
            <div className="post-card" key={item.id}>
              <h3 className="post-title">{item.title}</h3>
              <p className="post-snippet">{item.content.substring(0, 120)}...</p>
              <p className="post-author">-- {item.author}</p>

              <div className="btn-group">
                <Link to={`/edit/${item.id}`}>
                  <button
                    className="edit-btn"
                    onClick={() => {
                      handlePost(item);
                    }}
                  >
                    Edit
                  </button>
                </Link>

                <Link to={`/blog/${item.id}`}>
                  <button
                    className="read-btn"
                    onClick={() => {
                      readBlog(item);
                    }}
                  >
                    Read Blog
                  </button>
                </Link>

                <button
                  className="delete-btn"
                  onClick={() => {
                    deletePost(item);
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default PostList;
