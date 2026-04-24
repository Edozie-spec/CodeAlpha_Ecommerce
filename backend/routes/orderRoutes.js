const express=require('express');
const router=express.Router();
const Order=require('../models/Order');
const {protect}=require('../middleware/authMiddleware');

router.post('/', protect, async (req, res)=>{
    try{
        const {orderItems, totalPrice}=req.body;

        if (orderItems && orderItems.length===0) {
            return res.status(400).json({message:'No order items'});
        }

        const order= new Order({
            user: req.user._id,
            orderItems,
            totalPrice,
        });

        const createOrder=await order.save();
        res.status(201).json(createOrder);
    }  catch (error) {
        console.error(error);
        res.status(500).json({message:'Server error'});
    }
});

router.get('/myorders', protect, async (req, res)=>{
    try{
        const orders= await Order.find({user:req.user._id});
        res.json(orders);
    }  catch(error){
        console.error(error);
        res.status(500).json({message:'Server error'});
    }
}); 

router.get('/:id', protect, async (req, res)=>{
    try{
        const order=await Order.findById(req.params.id).populate(
            'user',
            'name email'
        );

        if (order) {
            res.json(order);
        } else {
            res.status(404).json({message:'Order not found'});
        }
    }  catch(error){
        console.error(error);
        res.status(500).json({message:'Server error'});
    }
});

module.exports=router;