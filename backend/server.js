const express=require('express');
const cors = require('cors');
require('dotenv').config();


const db = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/tasks', taskRoutes);

const PORT = 5000;

app.get('/',(req,res)=>{
    res.send('Task Management API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});