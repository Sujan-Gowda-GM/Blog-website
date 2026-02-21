import React, { useState } from "react";
import PostList from "./components/PostList";
import MyContext from "./Mycontext";
import PostForm from "./components/PostForm";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PostDetail from "./components/PostDetail";
import Register from "./components/Register";
import Login from "./components/Login";

const App = () => {
  const [val, setVal] = useState([]);
  const [users, setUsers] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [rblog, setRblog] = useState(null);
  function handlePost(post) {
    setEditingPost(post);
  }

  function readBlog(item) {
    setRblog(item);
  }

  return (
    <MyContext.Provider
      value={{
        val,
        setVal,
        handlePost,
        editingPost,
        setEditingPost,
        rblog,
        setRblog,
        readBlog,
        users,
        setUsers,
      }}
    >
      <Router>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<PostList />} />
          <Route path="/add" element={<PostForm />} />
          <Route path="/edit/:id" element={<PostForm />} />
          <Route path="blog/:id" element={<PostDetail />} />
        </Routes>
      </Router>
    </MyContext.Provider>
  );
};

export default App;
