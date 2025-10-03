import React, { useState, useEffect } from "react";
import { getTasks, deleteTask } from "../services/TaskService";
import TaskForm from "./TaskForm";   // your current form component
import { Card, CardContent, Typography, Button, Grid, Box } from "@mui/material"; // add Box


const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);

  const fetchTasks = () => {
    getTasks().then(res => setTasks(res.data)).catch(err => console.error(err));
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleDelete = (id) => {
    deleteTask(id).then(() => fetchTasks()).catch(err => console.error(err));
  };

  const handleEdit = (id) => {
    setEditingTaskId(id);
    setOpenModal(true);
  };

  const handleAdd = () => {
    setEditingTaskId(null);
    setOpenModal(true);
  };

  return (
    <div style={{ padding: 20 }}>
      <Button variant="contained" color="primary" onClick={handleAdd} style={{ marginBottom: 20 }}>Add Task</Button>
      <Grid container spacing={2}>
        {tasks.map(task => (
          <Grid item xs={12} sm={6} md={4} key={task.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{task.title}</Typography>
                <Typography color="textSecondary">{task.description}</Typography>
                <Typography>Status: {task.status}</Typography>
                <Box mt={1} display="flex" justifyContent="space-between">
                  <Button variant="contained" color="primary" size="small" onClick={() => handleEdit(task.id)}>Edit</Button>
                  <Button variant="outlined" color="secondary" size="small" onClick={() => handleDelete(task.id)}>Delete</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <TaskForm
        open={openModal}
        handleClose={() => setOpenModal(false)}
        refreshTasks={fetchTasks}
        taskId={editingTaskId}
      />
    </div>
  );
};

export default TaskList;
