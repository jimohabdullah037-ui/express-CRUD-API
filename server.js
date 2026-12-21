const express= require("express");
const app=express();
const port= 3000;
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
app.get(`/`,(req,res)=>{res.send("API is running")});
app .get(`/student`,(req,res)=>{res.send(`All students`)});
app.post(`/students`,(req,res)=>{res.send(`student created`)});
app.put(`/students/:id`,(req,res)=>{res.send(`student updated`)})
app.delete(`/students/:id`,(req,res)=>{res.send(`student deleted`)});
app.get(`/profile`,(req,res)=>{res.json({
    name:"jimoh",
    course:"Mechanical Engineering",
    level:'200'
})})

app.listen(port,()=>{console.log(`Server is running on port ${port}`)});


// app.get(`/api/status`,(req,res)=>{res.json({
//     status:"API is running",
//     message:"success"
// })});
// app.get(`/products/:id`,(req,res)=>{const id =req.params.id; res.json({productId:id})});


// app.get(`students/:id`,(req,res)=>{res.send(req.params.id)});
// app.get(`search`,(req ,res)=>{const name=req.query.name;res.send(`searching for ${name}`)});

// // app.post(`products`,(req,res)=>{
// //     const data=req.body;
// //     res.json{recieved:data}});

    
