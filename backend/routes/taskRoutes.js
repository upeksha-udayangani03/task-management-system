
const express = require('express');
const router = express.Router();

const db = require('../config/db');

// Create a new task

router.get('/test', (req, res) => {
    res.send('Task Routes are working!');
});


// Get all tasks
router.get('/', (req, res) => {

    const sql = `
        SELECT
            tasks.*,
            users.name AS assigned_person
        FROM tasks
        LEFT JOIN users
            ON tasks.assigned_user_id = users.id
        ORDER BY tasks.id DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error('Failed to fetch tasks:', err);

            return res.status(500).json({
                message: 'Failed to retrieve tasks'
            });
        }

        res.status(200).json(results);

    });

});


// Search and filter tasks
router.get('/search', (req, res) => {

    const { title, status, priority } = req.query;

    let sql = `
        SELECT
            tasks.*,
            users.name AS assigned_person
        FROM tasks
        LEFT JOIN users
            ON tasks.assigned_user_id = users.id
        WHERE 1 = 1
    `;

    const values = [];

    if (title) {
        sql += ' AND tasks.title LIKE ?';
        values.push(`%${title}%`);
    }

    if (status) {
        sql += ' AND tasks.status = ?';
        values.push(status);
    }

    if (priority) {
        sql += ' AND tasks.priority = ?';
        values.push(priority);
    }

    sql += ' ORDER BY tasks.id DESC';

    db.query(sql, values, (err, results) => {

        if (err) {
            console.error('Task search failed:', err);

            return res.status(500).json({
                message: 'Failed to search tasks'
            });
        }

        res.status(200).json(results);

    });

});


// Get task summary for dashboard
router.get('/summary', (req, res) => {

    const sql = `
        SELECT
            COUNT(*) AS total_tasks,
            SUM(status = 'Pending') AS pending_tasks,
            SUM(status = 'In Progress') AS in_progress_tasks,
            SUM(status = 'Completed') AS completed_tasks
        FROM tasks
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error('Failed to fetch task summary:', err);

            return res.status(500).json({
                message: 'Failed to retrieve task summary'
            });
        }

        res.status(200).json(results[0]);

    });

});

// Get all users
router.get('/users', (req, res) => {
    const sql = 'SELECT id, name FROM users ORDER BY name';

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Failed to fetch users:', err);
            return res.status(500).json({
                message: 'Failed to retrieve users'
            });
        }

        res.status(200).json(results);
    });
});



 // Get a single task by ID
router.get('/:id', (req, res) => {

    const taskId = req.params.id;

    const sql = `
        SELECT
            tasks.*,
            users.name AS assigned_person
        FROM tasks
        LEFT JOIN users
            ON tasks.assigned_user_id = users.id
        WHERE tasks.id = ?
    `;

    db.query(sql, [taskId], (err, results) => {

        if (err) {
            console.error('Failed to fetch task:', err);

            return res.status(500).json({
                message: 'Failed to retrieve task'
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json(results[0]);

    });

});


// Update an existing task
router.put('/:id', (req, res) => {

    const taskId = req.params.id;

    const {
        title,
        description,
        assigned_user_id,
        priority,
        due_date,
        status
    } = req.body;

    const sql = `
        UPDATE tasks
        SET title = ?,
            description = ?,
            assigned_user_id = ?,
            priority = ?,
            due_date = ?,
            status = ?
        WHERE id = ?
    `;

    const values = [
        title,
        description,
        assigned_user_id,
        priority,
        due_date,
        status,
        taskId
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            console.error('Task update failed:', err);

            return res.status(500).json({
                message: 'Failed to update task'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task updated successfully'
        });

    });

});



router.post('/create', (req, res) => {

   const {
    title,
    description,
    assigned_user_id,
    priority,
    due_date,
    status
} = req.body;

    const sql = `
    INSERT INTO tasks
    (title, description, assigned_user_id, priority, due_date, status)
    VALUES (?, ?, ?, ?, ?, ?)
`;

   const values = [
    title,
    description,
    assigned_user_id || null,
    priority,
    due_date || null,
    status
];

    db.query(sql, values, (err, result) => {

        if (err) {
            console.error('Task creation failed:', err);
            return res.status(500).json({
                message: 'Failed to create task'
            });
        }

        res.status(201).json({
            message: 'Task created successfully',
            taskId: result.insertId
        });

    });

});


// Delete a task
router.delete('/:id', (req, res) => {

    const taskId = req.params.id;

    const sql = 'DELETE FROM tasks WHERE id = ?';

    db.query(sql, [taskId], (err, result) => {

        if (err) {
            console.error('Task deletion failed:', err);

            return res.status(500).json({
                message: 'Failed to delete task'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully'
        });

    });

});




module.exports = router;
