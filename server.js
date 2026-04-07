require("dotenv").config()
const server = require("./app")
const port = process.env.PORT
const startServer = ()=>{
    server.listen(port,()=>{
        console.log(`Server is running in ${port}`)
    })
}

startServer()