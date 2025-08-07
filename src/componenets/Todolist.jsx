import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Task from "./Task";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

import "../style/style.css";

// context
import { useContext } from "react";
import { TodoContexts } from "../context/TodoContext";
import { useEffect } from "react";

function Todolist() {
  const { todo, setTodo } = useContext(TodoContexts);

  const [inputTodo, setInputTodo] = useState("");

  //this satae for toggle button
  // all, completed, not-completed
  const [displayedTodosType ,setDisplayedTodosType] = useState("all");




// this function is used to change the displayed type of todos
// it will change the value of displayedTodosType based on the toggle button
function changeDisplayedType(e){
  setDisplayedTodosType(e.target.value);
}

  function addHandler() {
    const addList = {
      title: inputTodo,
      id: uuidv4(),
      details: "",
      isCompleted: false,
    };
    const storageTodo= [...todo, addList]
    setTodo(storageTodo);
    localStorage.setItem("todo",JSON.stringify(storageTodo)?? [])
    setInputTodo("");
  }
  //we use this function to filter the todos based on the displayedTodosType
  // if displayedTodosType is completed then it will return the completed todos
  const completedTodos = todo.filter((t)=> {return t.isCompleted})
  
//here we are filtering the todos which are not completed
  // if displayedTodosType is not-completed then it will return the not completed todos
  const notCompletedTodos = todo.filter((t)=> {return !t.isCompleted})

  //here we make function for if state 
  let displaytodos = todo;

  // if displayedTodosType is completed, not-completed or all then it will return the respective todos
  // otherwise it will return all todos
  if(displayedTodosType == "completed"){
    displaytodos = completedTodos
    // if displayedTodosType is not-completed then it will return the not completed todos

  }else if(displayedTodosType == "not-completed"){
    displaytodos = notCompletedTodos 

    // if displayedTodosType is all then it will return all todos
  }else{
    displaytodos = todo;
  }


  const list = displaytodos.map((t) => {
    return <Task key={t.id} todos={t}  />;
  });


  useEffect(()=>{
    const storageTodos = JSON.parse(localStorage.getItem("todo"))
    setTodo(storageTodos)
  },[])

  
  return (
    <>
      <div>
        <Card
          sx={{
            minWidth: 500,
            maxHeight:"80vh",
            overflow:"scroll"
          }}
        >
          <CardContent>
            <div>
              <Typography variant="h3" component="div">
                Todo
              </Typography>
              <Divider />
              {/* taggle Button */}
              <ToggleButtonGroup
              //here we are using value to control the toggle button
                value={displayedTodosType}
                exclusive
                //here we are using onChange to change the value of toggle button
                onChange={changeDisplayedType}
                aria-label="text alignment"
              >
                {/* we are changeing value based on this value we connect it by use onChange */}
                <ToggleButton aria-label="left aligned" value={"completed"}>completed</ToggleButton>
                <ToggleButton aria-label="centered"  value={"not-completed"}>not completed</ToggleButton>
                <ToggleButton aria-label="right aligned" value={"all"}>All</ToggleButton>
              </ToggleButtonGroup >
              {/* ========taggle Button===== */}
            </div>
            {/* Task componenet */}
            
            {list}
            
            {/* Task componenet */}
            <Grid container spacing={2} sx={{ marginTop: "10px" }}>
              <Grid item size={8}>
                <TextField
                  id="outlined-basic"
                  label="Task"
                  variant="outlined"
                  sx={{ width: "100%" }}
                  onChange={(e) => {
                    setInputTodo(e.target.value);
                  }}
                  value={inputTodo}
                />
              </Grid>
              <Grid item size={4}>
                <Button
                  onClick={addHandler}
                  className="card"
                  variant="contained"
                  disabled={inputTodo.length == 0}
                  sx={{
                    width: "100%",
                    height: "100%",
                  }}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </div>
    </>
  );
}


export default Todolist;
