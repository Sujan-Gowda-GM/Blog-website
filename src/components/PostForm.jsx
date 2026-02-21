import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import MyContext from "../Mycontext";
import "../PostForm.css"; 

const PostForm = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const { editingPost, setEditingPost, setVal } = useContext(MyContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
      setAuthor(editingPost.author);
    }
  }, [editingPost]);

  function addValues(e) {
    e.preventDefault();
    const newPost = {
      title: title,
      content: content,
      author: author,
    };

    if (editingPost) {
      axios
        .put(`http://localhost:4000/posts/${editingPost.id}`, newPost)
        .then(() => {
          axios.get("http://localhost:4000/posts").then((result) => {
            setVal(result.data);
          });
          setTitle("");
          setContent("");
          setAuthor("");
          setEditingPost(null);
          navigate("/home");
        })
        .catch((err) => {
          alert("Failed to edit post");
        });
    } else {
      axios
        .post("http://localhost:4000/posts", newPost)
        .then(() => {
          setTitle("");
          setContent("");
          setAuthor("");
          navigate("/home");
        })
        .catch((err) => {
          alert("Failed to save post");
        });
    }
  }

  return (
    <div className="postform-container">
      <h2 className="form-heading">{editingPost ? "Edit Post" : "Create New Post"}</h2>
      <div className="form-group">
        <h3>Title</h3>
        <input
          type="text"
          placeholder="Enter the Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <h3>Content</h3>
        <textarea
          placeholder="Enter the Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="form-group">
        <h3>Author</h3>
        <input
          type="text"
          placeholder="Enter the Name of Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>

      <div className="button-group">
        <button onClick={addValues} className="submit-btn">Submit</button>
        <button onClick={() => navigate("/home")} className="cancel-btn">Cancel</button>
      </div>
    </div>
  );
};

export default PostForm;
