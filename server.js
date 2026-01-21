import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';


const app=express();
app.use(express.json())
app.use(cors())


mongoose.connect('mongodb://127.0.0.1:27017/TodoApp')
.then(()=>console.log('Mongodb Connected'))
.catch(()=>console.log('Error'))


const TodoSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    completed:String,
    available:{
        type:Boolean,
        default:false,
    }
});

const TodoModel=mongoose.model('Todos',TodoSchema)


app.post('/todo',async(req,res)=>{
    if(!req.body){
        res.status(400).send('give the proper details')
    }
    const data=new TodoModel(req.body);
    await data.save();
    res.status(201).send("Todo added successfully...");
});


app.get('/todo',async(req,res)=>{
    let data=await TodoModel.find();
    res.json(data)
});
app.delete("/todo/:id",async(req,res)=>{
    const id = req.params.id;
    const data=req.body;
    await TodoModel.findByIdAndDelete(id);
    res.send("Todo deleted....")
})

app.put('/todo/:id',async(req,res)=>{
    const id=req.params.id;
    const data=req.body;
    await TodoModel.findByIdAndUpdate(id,data,{new:true});
    res.send("Todo updated successfully...")
});

app.listen(3333,()=>{
    console.log("server started at port 3333");
})