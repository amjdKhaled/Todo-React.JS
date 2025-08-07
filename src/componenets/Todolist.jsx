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

function Todolist() {
  const { todo, setTodo } = useContext(TodoContexts);

  const [inputTodo, setInputTodo] = useState("");

  function addHandler() {
    const addList = {
      title: inputTodo,
      id: uuidv4(),
      details: "",
      isCompleted: false,
    };
    setTodo([...todo, addList]);
    setInputTodo("");
  }

  function chekchandler(todoid) {}

  const list = todo.map((t) => {
    return <Task key={t.id} todo={t} chekchandler={chekchandler} />;
  });
  return (
    <>
      <div>
        <Card
          sx={{
            minWidth: 500,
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
                // value={alignment}
                exclusive
                // onChange={handleAlignment}
                aria-label="text alignment"
              >
                <ToggleButton aria-label="left aligned">completed</ToggleButton>
                <ToggleButton aria-label="centered">not completed</ToggleButton>
                <ToggleButton aria-label="right aligned">All</ToggleButton>
              </ToggleButtonGroup>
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
