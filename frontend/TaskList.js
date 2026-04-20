import React from "react";
import API from "../services/api";

function TaskList({ tasks, fetchTasks }) {

  const deleteTask = async (id) => {
    await API.delete(`/${id}`);
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    await API.put(`/${task._id}`, {
      status: task.status === "Pending" ? "Completed" : "Pending"
    });
    fetchTasks();
  };

  return (
    <div className="p-3">
      {tasks.map((task) => (
        <div key={task._id} className="card p-2 mb-2">
          <h5>{task.title}</h5>
          <p>{task.description}</p>
          <p>Status: {task.status}</p>

          <button onClick={() => toggleStatus(task)} className="btn btn-success me-2">
            Toggle Status
          </button>

          <button onClick={() => deleteTask(task._id)} className="btn btn-danger">
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;