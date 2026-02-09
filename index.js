require('dotenv').config()
const express = require('express')
const app = express()
const port = 8000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/oy', (req, res) => {
  res.send('Honey Singh')
})

app.get('/by', (req, res) => {
  res.send('bye')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
