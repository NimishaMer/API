const mongoose = require('mongoose')

const userschema = mongoose({
    firstname:{
        type: String
    },
    secondname:{
        type: String
    },
     email:{
        type: String
    },
     mobileNo:{
        type: String
    },
     password:{
        type: String
    },
})