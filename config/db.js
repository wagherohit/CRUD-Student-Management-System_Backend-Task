const mongoose = require('mongoose')


const connectDb = async ()=>{
   try{
          await mongoose.connect('mongodb://localhost:27017/sudentsecom')
          console.log(`MongoDB Connect`)
          console.log(mongoose.connection.readyState)

   }
   catch(error)
   {
        console.log('MongoDB Connection Failed',error)
   }
}

connectDb()

module.exports = {connectDb}