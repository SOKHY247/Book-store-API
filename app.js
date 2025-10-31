const jsonServer = require('json-server')
const cors = require('cors')        // ❌ was `core`, should be `cors`
const dotenv = require('dotenv')

dotenv.config()

const server = jsonServer.create()
const middleware = jsonServer.defaults()
const router = jsonServer.router('data.json')  // ❌ use `router` for clarity

const PORT = process.env.PORT || 4000
const HOST = process.env.HOST || '127.0.0.1'

server.use(cors())          // ✅ now using correct variable name
server.use(middleware)
server.use(router)

server.listen(PORT, () => {
    console.log(`✅ JSON Server is running at http://${HOST}:${PORT}`)
});