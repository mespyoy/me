'use strict'

let counter = 1
const items = new Map()

function list() {
  return Array.from(items.values()).sort((a, b) => a.id - b.id)
}

function get(id) {
  return items.get(Number(id)) || null
}

function create(payload) {
  if (!payload || typeof payload.title !== 'string' || !payload.title.trim()) {
    const err = new Error('title is required')
    err.status = 400
    throw err
  }
  const item = {
    id: counter++,
    title: payload.title.trim(),
    completed: Boolean(payload.completed),
    createdAt: Date.now(),
  }
  items.set(item.id, item)
  return item
}

function update(id, payload) {
  const existing = get(id)
  if (!existing) {
    const err = new Error('not found')
    err.status = 404
    throw err
  }
  if (typeof payload.title === 'string') {
    existing.title = payload.title.trim()
  }
  if (typeof payload.completed === 'boolean') {
    existing.completed = payload.completed
  }
  existing.updatedAt = Date.now()
  return existing
}

function remove(id) {
  return items.delete(Number(id))
}

function reset() {
  items.clear()
  counter = 1
}

module.exports = { list, get, create, update, remove, reset }
