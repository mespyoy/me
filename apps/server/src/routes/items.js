'use strict'

const express = require('express')
const router = express.Router()
const store = require('../store')

router.get('/', (_req, res) => {
  res.json(store.list())
})

router.get('/:id', (req, res) => {
  const item = store.get(req.params.id)
  if (!item) return res.status(404).json({ error: 'not found' })
  res.json(item)
})

router.post('/', (req, res, next) => {
  try {
    const item = store.create(req.body || {})
    res.status(201).json(item)
  } catch (err) {
    next(err)
  }
})

router.put('/:id', (req, res, next) => {
  try {
    const item = store.update(req.params.id, req.body || {})
    res.json(item)
  } catch (err) {
    next(err)
  }
})

router.delete('/:id', (req, res) => {
  const ok = store.remove(req.params.id)
  res.status(ok ? 204 : 404).end()
})

module.exports = router
