import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


const ProfileComp = () => {
  const [task, setTask] = useState([]);
  const [newTask, setNewTaks] = useState("");

  const addTodo = () => {
    if (newTask.trim() !== "") {
      setTask([...task, newTask]);
    }
  };


  const containerStyle = {
    width: "300px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
  };

  const inputStyle = {
    padding: "8px",
    width: "100%",
    marginBottom: "10px",
  };

  const buttonStyle = {
    padding: "8px",
    cursor: "pointer",
    width: "100%",
  };

  console.log(task);
  return (
    <div style={containerStyle} >
      <input style={inputStyle} type="text" value={newTask} onChange={(e) => setNewTaks(e.target.value)}
       />
       <button style={buttonStyle} onClick={addTodo}>ADD</button>
       <ul>
        {task.map((data, index) => (
          <li key={index}>{data}</li>
        ))}
       </ul>
    </div>
  );
};

export default ProfileComp;