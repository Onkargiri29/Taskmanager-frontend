import React, { useState, useEffect } from "react";
import { Modal, Box, TextField, Button, MenuItem, Typography } from "@mui/material";
import { createTask, updateTask, getTaskById } from "../services/TaskService";

const style = { 
  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
  width: 400, bgcolor: 'background.paper', boxShadow: 24, p: 4
};

const TaskFormModal = ({ open, handleClose, refreshTasks, taskId }) => {
  const [task, setTask] = useState({ title: "", description: "", status: "PENDING" });

  useEffect(() => {
    if (taskId) {
      getTaskById(taskId).then(res => setTask(res.data));
    } else {
      setTask({ title: "", description: "", status: "PENDING" });
    }
  }, [taskId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask({ ...task, [name]: value });
  };

  const handleSubmit = () => {
    if (taskId) {
      updateTask(taskId, task).then(() => { refreshTasks(); handleClose(); });
    } else {
      createTask(task).then(() => { refreshTasks(); handleClose(); });
    }
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6" mb={2}>{taskId ? "Edit Task" : "Add Task"}</Typography>
        <TextField fullWidth label="Title" name="title" value={task.title} onChange={handleChange} margin="normal"/>
        <TextField fullWidth label="Description" name="description" value={task.description} onChange={handleChange} margin="normal"/>
        <TextField select fullWidth label="Status" name="status" value={task.status} onChange={handleChange} margin="normal">
          <MenuItem value="PENDING">PENDING</MenuItem>
          <MenuItem value="IN_PROGRESS">IN_PROGRESS</MenuItem>
          <MenuItem value="DONE">DONE</MenuItem>
        </TextField>
        <Box mt={2} display="flex" justifyContent="space-between">
          <Button variant="contained" color="primary" onClick={handleSubmit}>{taskId ? "Update" : "Add"}</Button>
          <Button variant="outlined" color="secondary" onClick={handleClose}>Cancel</Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default TaskFormModal;
