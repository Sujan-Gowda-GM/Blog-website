import React, { useContext, useEffect, useState } from "react";
import MyContext from "../Mycontext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../PostDetail.css"; 

const PostDetail = () => {
  const { rblog } = useContext(MyContext);
  const nav = useNavigate();
  const [output, setOutput] = useState({});

  useEffect(() => {
    if (rblog) {
      axios
        .get(`http://localhost:4000/posts/${rblog.id}`)
        .then((result) => {
          setOutput(result.data);
        })
        .catch(() => alert("Failed to fetch the blog"));
    }
  }, [rblog]);

  return (
    <div className="detail-container">
      <div className="detail-card">
        <h2 className="detail-heading">Here is your Blog</h2>
        <h3 className="detail-title">{output.title}</h3>
        <p className="detail-content">
          <i>{output.content}</i>
        </p>
        <p className="detail-author">-- {output.author}</p>

        <button className="back-btn" onClick={() => nav("/home")}>
          ⬅ Go Back
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
