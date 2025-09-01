import "./App.css";
import React, { useMemo, useReducer, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { createContext } from "react";
export const Useproduct = createContext();

function App() {
  let refinput = useRef();

  const [todos, settodos] = useState([]);
  const handleclik = () => {
    if (refinput.current.value.trim() == "") {
      return;
    }
    settodos([...todos, refinput.current.value]);

    refinput.current.value = "";
  };
  const deleteitem = (index) => {
  settodos(todos.filter((_, i) => i !== index));


  };

  return (
    <>
      <div className="app">
        <input type="text" ref={refinput} />
        <button onClick={handleclik}>Add Task</button>
        <ul>
          {todos.map((todo, index) => {
            return (
              <>
                <div className="added_item" >
                  <li key={index} style={{ width: "90%" }}>
                    {todo}
                  </li>
                  <li className="delete_icon" onClick={() => deleteitem(index)}>
                    <span>
                      <FontAwesomeIcon icon={faTrash} />
                    </span>
                  </li>
                </div>
              </>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
