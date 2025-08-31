const express = require('express');
const cors = require('cors');
const app = express();
const tasksRouter = require('./routes/tasks');
const db = require('./db');


const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());


app.use('/api/tasks', tasksRouter);


app.get('/', (req, res) => res.json({ message: 'Task Manager API' }));


app.listen(PORT, () => {
console.log('Server listening on port', PORT);
});