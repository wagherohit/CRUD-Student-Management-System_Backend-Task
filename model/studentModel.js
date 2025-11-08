const mongoose = require('mongoose')


const studentsSchema = new mongoose.Schema({
    name:String,
    email:String,
    contactNumber:Number,
    course:String,
    batchCode:String,
    joiningDate:String,
    remarks:String
})


module.exports = mongoose.model("students", studentsSchema)