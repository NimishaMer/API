const mongoose = require('mongoose');

const dbconnect = ()=>{
    mongoose.connect("mongodb://localhost:27017/apicall")
    .then(()=>console.log("DB connnect!!!!!!!!"))
    .catch(err => console.log(err))
}


module.exports = dbconnect;
