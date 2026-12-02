
const express = require('express')
const cors = require('cors')

const taskRoutes = require('./routes/taskRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Task Tracker API is running successfully!',
  })
})

app.use('/tasks', taskRoutes)

module.exports = app
