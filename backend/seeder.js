const mongoose=require('mongoose');
const Product= require('./models/Product');
require('dotenv').config();

const products= [
  {
    name: 'Classic White T-Shirt',
    image: 'https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Comfortable cotton t-shirt',
    price: 29.99,
    countInStock: 50,
  },
  {
    name: 'Slim Fit Jeans',
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Stylish slim fit denim jeans',
    price: 59.99,
    countInStock: 30,
  },
  {
    name: 'Leather Sneakers',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Premium leather sneakers',
    price: 89.99,
    countInStock: 38,
  },
  {
    name: 'Wool Blend Coat',
    image: ' https://images.pexels.com/photos/1040173/pexels-photo-1040173.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Warm wool blend coat',
    price: 149.99,
    countInStock: 40,
  },
  {
    name: 'Fjallraven - Foldsack No. 1 Backpack',
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Your perfect pack for everyday use and walks in the forest. Fits laptops up to 15 inches.',
    price: 109.95,
    countInStock: 23,
  },
  {
    name: 'Mens Casual Premium Slim Fit T-Shirt',
    image: 'https://images.pexels.com/photos/297933/pexels-photo-297933.jpeg?auto=compress&cs=tinysrgb&w=300',
    description: 'Slim-fitting style, contrast raglan long sleeve, made from lightweight and soft fabric.',
    price: 42.30,
    countInStock: 45,
  },
  {
    name: 'Mens Cotton Jacket',
    image: 'https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg',
    description: 'Great outerwear jacket for Spring/Autumn/Winter, suitable for many outdoor activities.',
    price: 55.99,
    countInStock: 25,
  },
  {
    name: 'Mens Casual Slim Fit Shirt',
    image: 'https://images.pexels.com/photos/13932021/pexels-photo-13932021.jpeg',
    description: 'A classic slim-fit shirt, perfect for casual or semi-formal occasions.',
    price: 22.99,
    countInStock: 30,
  },
  {
    name: 'John Hardy Legends Naga Bracelet',
    image: 'https://images.pexels.com/photos/25489169/pexels-photo-25489169.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Inspired by the mythical water dragon. A beautiful gold and silver piece.',
    price: 95.00,
    countInStock: 15,
  },
  {
    name: 'Solid Gold Petite Micropave Earrings',
    image: 'https://images.pexels.com/photos/32989030/pexels-photo-32989030/free-photo-of-elegant-gold-and-green-chandelier-earrings.jpeg',
    description: 'Satisfaction Guaranteed. A stunning pair of petite micropave earrings.',
    price: 168.00,
    countInStock: 18,
  },
];

mongoose.connect(process.env.MONGO_URI)
.then(async () => {
    console.log('Connected to MongoDB');

    await Product.deleteMany();
    console.log('Products cleared');

    await Product.insertMany(products);
    console.log('Sample products added!');

    process.exit();
})
.catch((err)=>{
    console.log('Error:', err);
    process.exit(1);
});