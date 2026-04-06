require("dotenv").config()
const app = require("./app")
const port = process.env.PORT
const startServer = ()=>{
    app.listen(port,()=>{
        console.log(`Server is running in ${port}`)
    })
}

startServer()