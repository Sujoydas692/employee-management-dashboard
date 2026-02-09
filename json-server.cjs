const jsonServer = require('json-server')
const server = jsonServer.create()
const router = jsonServer.router('db.json', {
  foreignKeySuffix: 'Id',
  _isFake: false
})

const middlewares = jsonServer.defaults()

server.use(middlewares)
server.use(jsonServer.bodyParser)

server.use((req, res, next) => {
  if (req.method === 'POST') {
    const db = router.db
    const collection = db.get(req.path.substring(1))
    
    if (collection && collection.value()) {
      const items = collection.value()
      
      let newId = 1
      if (items.length > 0) {
        const maxId = Math.max(...items.map(item => item.id || 0))
        newId = maxId + 1
      }
      
      while (items.some(item => item.id === newId)) {
        newId++
      }
      
      req.body.id = newId
      req.body.createdAt = new Date().toISOString()
      req.body.updatedAt = new Date().toISOString()
    }
  }
  
  if (req.method === 'PUT' || req.method === 'PATCH') {
    req.body.updatedAt = new Date().toISOString()
  }
  
  setTimeout(next, 100)
})

server.use(router)

const PORT = 3000
server.listen(PORT, () => {
  console.log(`✅ JSON Server running on http://localhost:${PORT}`)
})