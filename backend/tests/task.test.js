
require('dotenv').config()

const test = require('node:test')
const assert = require('node:assert/strict')
const mongoose = require('mongoose')
const request = require('supertest')

const app = require('../src/app')
const Task = require('../src/models/Task')

const TEST_DB_URI =
  'mongodb://127.0.0.1:27017/task_tracker_test'

test('Task API tests', async (t) => {
  await mongoose.connect(TEST_DB_URI)

  await Task.deleteMany({})

  // Test 1: Reject task creation without a title
  await t.test('rejects task creation with missing title', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({
        description: 'Task without a title',
        priority: 'High',
      })

    assert.equal(response.status, 400)
    assert.equal(response.body.success, false)
    assert.equal(response.body.message, 'Task title is required')
  })

  // Test 2: Successfully update a task status
  await t.test('successfully updates task status', async () => {
    const task = await Task.create({
      title: 'Test task',
      status: 'To Do',
      priority: 'Medium',
    })

    const response = await request(app)
      .patch(`/tasks/${task._id}`)
      .send({
        status: 'In Progress',
      })

    assert.equal(response.status, 200)
    assert.equal(response.body.success, true)
    assert.equal(response.body.task.status, 'In Progress')

    const updatedTask = await Task.findById(task._id)

    assert.equal(updatedTask.status, 'In Progress')
  })

  await Task.deleteMany({})
  await mongoose.connection.close()
})
