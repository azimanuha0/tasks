const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());

// File path
const tasksFile = path.join(__dirname, 'data/tasks.json');

// Read tasks from file
const readTasks = () => {
    if (!fs.existsSync(tasksFile)) return [];
    const data = fs.readFileSync(tasksFile);
    return JSON.parse(data);
};

// Write tasks to file
const writeTasks = (tasks) => {
    fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
};

// Task 1: Create new task (POST)
app.post('/api/tasks', (req, res) => {
    const { title, description, priority } = req.body;
    const validPriorities = ["low", "medium", "high", "urgent"];

    if (!title || !priority) {
        return res.status(400).json({ error: "Title and priority required" });
    }

    if (!validPriorities.includes(priority)) {
        return res.status(400).json({ error: "Invalid priority" });
    }

    const tasks = readTasks();
    const newTask = {
        taskId: "TASK-" + Date.now(),
        title,
        description: description || "",
        priority,
        status: "pending",
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    writeTasks(tasks);

    res.status(201).json(newTask);
});

// Task 2: Get all tasks (GET)
app.get('/api/tasks', (req, res) => {
    try {
        const tasks = readTasks();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: "Unable to load tasks" });
    }
});

app.get("/", (req, res) => {
  res.send("Server Working!");
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
