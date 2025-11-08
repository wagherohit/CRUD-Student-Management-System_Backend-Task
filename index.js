const express = require('express')
const app = express()

const connectDb = require('./config/db')
const students = require('./model/studentModel')


app.use(express.static('public/'))
app.use(express.urlencoded({extended:true}))
app.set("view engine", "ejs");


app.get('/',async(req,res)=>{
    try{
        const result = await students.find()
        const obj= {data:result}
    res.render("index.ejs",obj)

    }
    catch(eror){

    }
})

app.get('/add',(req,res)=>{
    res.render('addStudent.ejs')
})

app.post('/saveForm',async(req,res)=>{
    try{
        const result = new students(req.body)

        await result.save()
        res.redirect('/')

    }
    catch(error){
        console.log('insert data Failed', error)

    }
})

app.get('/delete/:id',async(req,res)=>{

    try{
         const id = req.params.id

         await students.findByIdAndDelete(id)
         console.log("data deleted")
        // res.send("data deleted" + id)

        res.redirect('/')

    }
    catch(err){
        console.log('student data not deleted',err)

    }
})


app.get('/edit/:id',async(req,res)=>{
    try{
        const id = req.params.id

     const result =   await students.findById(id)

     const obj = {data : result}

     res.render('update.ejs', obj)

    }
    catch(err){
        console.log("server error",err)

    }


})

app.post('/update/:id',async(req,res)=>{

    try{
        const id = req.params.id

        const result = await students.findByIdAndUpdate(id, req.body)

        //   res.send('data updated',result)
        console.log("data Updated Suceess✅")

        res.redirect('/')


    }
    catch(err){
        console.log('Data Updated Failed...!❌')

    }
})




const PORT =3000
app.listen(PORT,()=>{
    console.log( `Server is Running ${PORT}`)
})