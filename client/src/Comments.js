import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Comments() {
  const [comments, setComments] = useState([]);
  const [newText, setNewText] = useState("");
  const [newAuthor, setAuthor] = useState("");

useEffect(() => {
  axios.get("http://localhost:5000/comments").then(res => {
    console.log("API response:", res.data);
    setComments(res.data);
  });
}, []);


  const addComment = async () => {
    const res = await axios.post("http://localhost:5000/comments", { 
      text: newText,
      author: newAuthor
    });
    setComments([...comments, res.data]);
    setNewText("");
  };

  const editComment = async (id, oldText) => {
    const newText = prompt("Edit comment:", oldText);
    if (newText) {
      const res = await axios.put(`http://localhost:5000/comments/${id}`, { text: newText });
      setComments(comments.map(c => (c.id === id ? res.data : c)));
    }
  };

  const deleteComment = async (id) => {
    await axios.delete(`http://localhost:5000/comments/${id}`);
    setComments(comments.filter(c => c.id !== id));
  };

  return (
    <div>
      <h2>Comments</h2>
      {comments.map(c => (
        <div key={c.id} style={{ borderBottom: "1px solid #ccc", marginBottom: "10px" }}>
          <p><strong>{c.author}</strong> ({new Date(c.date).toLocaleString() })</p>
          <p>{c.text}</p>
          {c.image && <img src={c.image} alt="author" style={{ width: "50px" }} />}
          <p>👍 {c.likes}</p>
          <button 
            style={{ marginRight: "5px", marginBottom: "10px" }}
            onClick={() => editComment(c.id, c.text)}
          >
            Edit
          </button>
          <button 
            style={{ marginBottom: "10px" }} 
            onClick={() => deleteComment(c.id)}
          >
            Delete
          </button>
        </div>
      ))}
      <input style={{ marginRight: "10px" }} value={newAuthor} onChange={e => setAuthor(e.target.value)} placeholder="Your name" />
      <input value={newText} onChange={e => setNewText(e.target.value)} placeholder="New comment" />
      <button 
        style={{ marginLeft: "10px" }} 
        onClick={addComment}
      >
        Add
      </button>
    </div>
  );
}