const express=require (`express`);
const app=express();
const PORT= 3000;

app.use (express.json());
let products =[
    {id:1,name:"laptop",price:750000},
    {id:2, name:"smartphone", price:350000},
    {id:3, name:"headphone", price:250000},
    {id:4,name:"keyboard",price:18000},
    {id:5,name:"mouse",price:10000},
    {id:6,name:"printer",price:120000},
    {id:7,name:"flash drive",price:8000},
    {id:8,name:"powerbank",price:30000},
    {id:9,name:"USBcable",price:5000},
    {id:10,name:"earpod",price: 30000},
];

app.post("/products",(req,res)=>{
    const newProduct={
        id :Date.now(),
        name:req.body.name,
        price:req.body.price
    };
    products.push(newProduct);
    res.status(201).json({
        message:"Product added successfully",
        product:newProduct
    });
});

app.get("/products",(req,res)=>{
    res.json(products);
});

app.get("/products/:id",(req,res)=>{
    const productId=Number(req.params.id);
    const product=products.find(p=>p.id===productId);
    if(!product){
        res.status(404).json({message:"Product not found"});
    } else {
        res.json(product);
    }
});

app.put("/products/:id",(req,res)=>{
    const productId=Number(req.params.id);
    const productIndex=products.findIndex(p=>p.id===productId);
    if(productIndex===-1){
        res.status(404).json({message:"Product not found"});
    } else {
        products[productIndex].name=req.body.name || products[productIndex].name;
        products[productIndex].price=req.body.price || products[productIndex].price;
        res.json({
            message:"Product updated successfully",
            product:products[productIndex]
        });
    }
});


app.delete("/products/:id",(req,res)=>{
    const productId=Number(req.params.id);
    const productIndex=products.findIndex(p=>p.id===productId);
    if(productIndex===-1){
        res.status(404).json({message:"Product not found"});
    } else {
        products.splice(productIndex,1);
        res.json({message:"Product deleted successfully"});
    }
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});

