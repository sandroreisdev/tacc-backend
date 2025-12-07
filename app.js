const express = require('express')
const cors = require('cors')
const router = require('./routers/router')
const app = express()

app.use(express.json())
app.use(cors())
app.use('/', router)

const port = 8081
app.listen(port, () => {
    console.log(`{Servidor rodando em http://localhost:${port}}`)
})