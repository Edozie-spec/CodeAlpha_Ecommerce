const express = require('express');
const cors =require('cors');
const mongoose = require('mongoose');
require ('dotenv').config();

const userRoutes=require('./routes/userRoutes');
const productRoutes=require('./routes/productRoutes');
const orderRoutes=require('./routes/orderRoutes');

const app=express();

app.use(cors());
app.use(express.json());

app.use((req,res,next)=>{res.setHeader('Connection', 'close');
    next();
});

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.get('/',(req,res)=>{
    res.send('API is running...');
});

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log('MongoDB Connected'))
.catch(err => console.log('MongoDB Connection Error:', err))

const PORT = process.env.PORT || 5001;

const server= app.listen(PORT,'0.0.0.0', () =>{ 
    console.log(`Server running at http://127.0.0.1:${PORT}`);
console.log(`Also try:http://localhost:${PORT}`);
});

server.on('error',(err)=>{
    console.log('Server error:', err.message);
});