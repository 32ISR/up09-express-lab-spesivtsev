const express = require('express')
const productsRouter = require('./routes/products.js')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
  const startedAt = new Date()

  res.on('finish', () => {
    console.log(startedAt, req.method, req.originalUrl)
  })

  next()
})

app.get("/api", (req, res) => {
    res.status(200).json({ message: "Service is healthy" })
})

app.get('/', (req, res) => {
  res.json({ message: 'Добро пожаловать' })
})

app.use('/api/products', productsRouter)

app.use((req, res) => {
    res.status(404).json({ message: `Маршрут ${req.originalUrl} не был найден` })
})

module.exports = app