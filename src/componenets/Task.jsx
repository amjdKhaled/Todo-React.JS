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

// dialog
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from "@mui/material/Button";
import TextField from '@mui/material/TextField';




const Task = ({todos}) => {

// context
  const { todo, setTodo } = useContext(TodoContexts);

  // Hooks
  const [dialogDelete, setDialogDelete] = useState(false);
  const [dialogUpdate, setDialogUpdate] = useState(false);
  const [updateTodos , setUpdateTodos] = useState({title: todos.title, details: todos.details});

  // isCompeted to true or false
  function checkclickhandler() {
    const iscompleteTodos = todo.map((t) => {
      if (t.id == todos.id) {
        t.isCompleted = !t.isCompleted;
        
      }
      return t;
    }
  );
     
    setTodo(iscompleteTodos);
    localStorage.setItem("todo",JSON.stringify(iscompleteTodos))
  }
// isCompeted to true or false
  function openhandler(){
    setDialogDelete(true);
  }

  function closehandler(){
    setDialogDelete(false);
  }

    function openUpdatehandler(){
    setDialogUpdate(true);
  }

  function closeUpdatehandler(){
    setDialogUpdate(false);
  }
  

  function deleteTask()  {
   const deletetask = todo.filter((t)=>{
      return t.id !== todos.id;
    })
    setTodo(deletetask);
    localStorage.setItem("todo",JSON.stringify(deletetask))
  }

  function updateTask()  {
   const update = todo.map((t)=>{
  if(t.id == todos.id){
    return {...t, title: updateTodos.title, details: updateTodos.details};
    
  }else{
    return t;
  }
})
setTodo(update);
localStorage.setItem("todo",JSON.stringify(update))
setDialogUpdate(false);
  }

  return (
    <>
    {/* ====================update Modl================ */}
    <Dialog open={dialogUpdate} onClose={closeUpdatehandler}>
        <DialogTitle>Subscribe</DialogTitle>
        <DialogContent sx={{ paddingBottom: 0 }}>
          <DialogContentText>
            do you want to update this task?
          </DialogContentText>
          <form onSubmit={(e) => { e.preventDefault(); updateTask(); }}>
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="Task Title"
              type="text"
              fullWidth
              variant="standard"
              value={updateTodos.title}
              onChange={(e) => setUpdateTodos({ ...updateTodos, title: e.target.value })}
              
            />
            <TextField
              autoFocuss
              required
              margin="dense"
              id="name"
              name="email"
              label="Details"
              type="text"
              fullWidth
              variant="standard"
              onChange={(e)=>setUpdateTodos({...updateTodos,details:e.target.value})}
              value={updateTodos.details}
            />
            <DialogActions>
              <Button onClick={closeUpdatehandler}>Cancel</Button>
              <Button type="submit"  autoFocus>confilrm</Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    {/* ====================update Modl================ */}




    {/* ====================delete modal=============== */}
      
      <Dialog
        open={dialogDelete}
        onClose={closehandler}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Delete Task"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            are you sure you want to delete this task?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={closehandler}>No</Button>
          <Button autoFocus onClick={deleteTask}>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
    {/* ====================delete modal====================== */}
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
              <Typography variant="h6" sx={{textDecoration: todo.isCompleted && "line-through"}}>{todos.title}</Typography>
              <Typography variant="body2" >{todos.details}</Typography>
            </Grid>
            <Grid item size={4}>

            {/* ==================================Buttons================================== */}

            {/* ====================delete Buttn======================= */}
              <IconButton
                aria-label="delete"
                className="button"
                onClick={openhandler}
              >
                <DeleteIcon />
              </IconButton>
                {/* ====================delete Buttn======================= */}
              <IconButton aria-label="delete" className="button" onClick={openUpdatehandler}>
                <UpdateIcon />
              </IconButton>
              <IconButton
                sx={{
                  color: todos.isCompleted ? "white" : "#CD9CFF",
                  backgroundColor: todos.isCompleted ? "#CD9CFF" : "white",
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
