import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./Todo.css"

export default function Todo(){

  let [Todos, setTodos] = useState([{task: "this is a sample task", id: uuidv4(), completed : false}]);
  let [newTodo, setNewTodo] = useState([""]);
  let addTodo = () => {
      setTodos((prevTodos) => {
        return [...prevTodos,{ task: newTodo, id: uuidv4(), completed : false}];
      });
      setNewTodo("");
      console.log("adding new task");
  }; 
  let updatetaskvalue = (event) => {
      setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    setTodos(Todos.filter((todo) => todo.id != id)) ;
  };

  //updating all ele in Todos array
  let UpperCaseAll = () => {
    setTodos((Todos) => 
    Todos.map((todo) =>{ //here Todos is array of all tasks and each is todo
      return{ 
        ...todo,
        task: todo.task.toUpperCase(),
    };
  })
 );
}; 

  //uppercase specific ele when button clicked
  let UpperCaseSpecific = (id) => {
    setTodos((Todos) =>
    Todos.map((todo) => {
      if(todo.id == id){
          return {
        ...todo,
        task : todo.task.toUpperCase() ,
      };
      }else{
        return todo;
      }
    })
    )
  }; 

  let marktaskdone = (id) => {
    setTodos((Todos) => 
      Todos.map((todos) => 
        todos.id === id ? {...todos, completed: !todos.completed} : todos 
      )
    ); 
  };

  let markalldone = () => {
    setTodos((Todos) => 
      Todos.map((todos) => 
      ({...todos, completed: true}))
    ); 
  };

  return (
    <div>
        <h1>This is a To do list Maker</h1>
        <div>
          <input type="text" placeholder="Enter your task here" value={newTodo} onChange={updatetaskvalue}/>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <button onClick={addTodo}>Add</button>
          <br /><br /><br />
          <hr />
          <h4>To do List</h4>
          <ul>
            {
              Todos.map((todo) => (
               <li key={todo.id}>
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    cursor: "pointer"
                  }}
                >{todo.task}<hr/></span>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <button onClick={() => deleteTodo(todo.id)}>Remove</button>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <button onClick={() => UpperCaseSpecific(todo.id)}>UpperCasesSpecific</button>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <button onClick={() => marktaskdone(todo.id)} style={{ textDecoration: todo.completed ? "line-through" : "none",
                  cursor:"pointer"
                }}>Mark done</button>
               </li>
            ))
            }
          </ul>
        </div>
        <button onClick={ UpperCaseAll }>UpperCaseAll</button>
        <button onClick={markalldone}>Mark All As Done</button>
    </div>
  );
}