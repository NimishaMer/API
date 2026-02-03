const express = require('express')
const port = 9999 ;
const app = express();

//middleware
app.use(express.urlencoded());


//routes
app.use("/", require("./routes/index.routes"))


app.listen(port, ()=>{
    console.log(`localhost:${port}`)
})