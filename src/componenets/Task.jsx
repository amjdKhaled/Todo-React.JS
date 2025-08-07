import React, { useContext, useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import Grid from "@mui/material/Grid";
import { v4 as uuidv4 } from "uuid";
import "../style/style.css";

//icons
import UpdateIcon from "@mui/icons-material/Update";
import DeleteIcon from "@mui/icons-material/Delete";

// context
import { TodoContexts } from "../context/TodoContext";

const Task = () => {
  const { todo, setTodo } = useContext(TodoContexts);
  function checkclickhandler() {
    const updateTodos = todo.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodo(updateTodos);
  }
  // function deleteTodo(id) {
  //   setTodo(todo.filter((d) => d.id !== id));
  // }
  // function updatehandler(id) {
  //   setTodo(
  //     todo.map((item) =>
  //       item.id === id ? { ...item, title: "omer alhawsa" } : item
  //     )
  //   );
  // }

  return (
    <>
      <Card
        className="card"
        sx={{
          minWidth: 275,
          marginTop: "20px",
          backgroundColor: "#CD9CFF",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid item size={8}>
              <Typography variant="h6">{todo.title}</Typography>
              <Typography variant="body2">{todo.details}</Typography>
            </Grid>
            <Grid item size={4}>
              {/* =====================Buttons========================= */}

              <IconButton
                aria-label="delete"
                className="button"
                onClick={onclick}
              >
                <DeleteIcon />
              </IconButton>
              <IconButton aria-label="delete" className="button">
                <UpdateIcon />
              </IconButton>
              <IconButton
                sx={{
                  color: todo.isCompleted ? "white" : "#CD9CFF",
                  backgroundColor: todo.isCompleted ? "#CD9CFF" : "white",
                }}
                className="button"
                onClick={() => {
                  checkclickhandler();
                }}
              >
                <CheckIcon />
              </IconButton>

              {/* ======================Buttons======================= */}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
};

export default Task;
