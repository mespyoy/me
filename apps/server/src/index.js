'use strict'

const express = require('express')
const cors = require('cors')
const itemsRouter = require('./routes/items')
const healthRouter = require('./routes/health')

const app = express()
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'workspace server is running' })
})

app.use('/api/health', healthRouter)
app.use('/api/items', itemsRouter)

app.use((err, req, res, _next) => {
  console.error('[server]', err)
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  })
})

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`[server] listening on http://localhost:${PORT}`)
  })
}

module.exports = app
