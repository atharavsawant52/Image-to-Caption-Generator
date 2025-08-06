const mongoose = require('mongoose')

const connectToDB=()=>{
    mongoose.connect(process.env.MONGODB_URL).then(()=>{
        console.log("DB Connected...")
    }).catch((err)=>{
        console.log(err)
    })
}

module.exports=connectToDB;