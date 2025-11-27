import React, { useState } from "react";

export default function TodoInput({ onAdd }){
  const [text, setText] = useState("");

  function handleSubmit(e){
    e.preventDefault();
    onAdd(text);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="todo-input">
      <input 
        type="text" 
        value={text} 
        placeholder="Add a todo..." 
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
