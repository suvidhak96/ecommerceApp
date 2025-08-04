import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private Products:Product[]=[
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation.',
    price: 150,
    category: 'Electronics',
    rating: 4.5,
    imageUrl: 'https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhZHBob25lfGVufDB8fDB8fHww',
    reviews: [
      {
        id: 1,
        author: 'Alice',
        rating: 5,
        comment: 'Excellent sound quality and comfort!',
        date: '2023-10-01'
      }
    ]
  },
  {
    id: 2,
    name: 'Running Shoes',
    description: 'Breathable and durable running shoes for everyday workouts.',
    price: 90,
    category: 'Footwear',
    rating: 4.2,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    reviews: [
      {
        id: 2,
        author: 'Mark',
        rating: 4,
        comment: 'Super comfortable for long runs.',
        date: '2023-09-15'
      }
    ]
  },
  {
    id: 3,
    name: 'Smart Watch',
    description: 'Feature-rich smart watch with fitness tracking.',
    price: 199,
    category: 'Electronics',
    rating: 4.3,
    imageUrl: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    reviews: [
      {
        id: 3,
        author: 'Jane',
        rating: 4,
        comment: 'Tracks steps and sleep perfectly.',
        date: '2023-08-21'
      }
    ]
  },
{
  id: 4,
  name: 'Premium Slim Leather Wallet',
  description: 'A sleek, handcrafted leather wallet with RFID protection. Perfectly designed for minimalists who value both style and functionality.',
  price: 45,
  category: 'Accessories',
  rating: 4.2,
  imageUrl: 'https://images.unsplash.com/photo-1624538000860-24716b9050f2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  reviews: [
    {
      id: 4,
      author: 'David',
      rating: 4,
      comment: 'Great quality leather. Slim enough to fit in any pocket.',
      date: '2023-07-14'
    }
  ]
},
{
  id: 5,
  name: 'Polarized UV-Protective Sunglasses',
  description: 'Stylish, lightweight sunglasses with polarized lenses offering 100% UV protection—perfect for driving, travel, and sunny days.',
  price: 70,
  category: 'Accessories',
  rating: 4.3,
  imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  reviews: [
    {
      id: 5,
      author: 'Sophie',
      rating: 5,
      comment: 'Stylish and blocks the sun well. Great for long drives and beach days!',
      date: '2023-06-11'
    }
  ]
},
{
  id: 6,
  name: 'Portable Bluetooth Speaker',
  description: 'Compact and stylish Bluetooth speaker with deep bass, long battery life, and seamless connectivity—ideal for both indoor and outdoor use.',
  price: 65,
  category: 'Audio & Electronics',
  rating: 4.6,
  imageUrl: 'https://plus.unsplash.com/premium_photo-1683141496040-eeef9702269f?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  reviews: [
    {
      id: 6,
      author: 'Tom',
      rating: 5,
      comment: 'Crystal-clear sound and surprisingly powerful bass. Battery lasts all day!',
      date: '2023-10-05'
    }
  ]
},
{
  id: 7,
  name: 'Elegant Leather Purse Ladies',
  description: 'A compact and stylish leather purse with multiple compartments—perfect for daily use or special occasions.',
  price: 25,
  category: 'Accessories',
  rating: 4.2,
  imageUrl: 'https://plus.unsplash.com/premium_photo-1664392147011-2a720f214e01?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHVyc2V8ZW58MHx8MHx8fDA%3D',
  reviews: [
    {
      id: 7,
      author: 'Ravi',
      rating: 4,
      comment: 'Looks classy and fits all my essentials. Great value!',
      date: '2023-08-19'
    }
  ]
},
  {
    id: 8,
    name: 'Multipurpose Kitchen Storage Rack',
    description: 'Durable backpack with laptop sleeve and compartments.',
    price: 55,
    category: 'Accessories',
    rating: 4.2,
    imageUrl: 'https://images.unsplash.com/photo-1583241475880-083f84372725?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1peGVyfGVufDB8fDB8fHww',
    reviews: [
      {
        id: 8,
        author: 'Amir',
        rating: 4,
        comment: 'Spacious and sturdy.',
        date: '2023-09-02'
      }
    ]
  },
 {
  id: 9,
  name: 'Wired Keyboard',
  description: 'A full-size, ergonomic wired keyboard with quiet keys and comfortable wrist support—ideal for long working hours.',
  price: 40,
  category: 'Computer Accessories',
  rating: 4.3,
  imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
  reviews: [
    {
      id: 9,
      author: 'Neha',
      rating: 4,
      comment: 'Very comfortable for daily office use. Keys are smooth and responsive.',
      date: '2023-07-29'
    }
  ]
},
{
  id: 10,
  name: 'Premium Dry Fruits Mix',
  description: 'A healthy and nutritious blend of premium almonds, cashews, and raisins—perfect for snacking or gifting.',
  price: 60,
  category: 'Grocery',
  rating: 4.7,
  imageUrl: 'https://images.unsplash.com/photo-1626196340006-f89d9bedf1c6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGFsbW9uZHxlbnwwfHwwfHx8MA%3D%3D',
  reviews: [
    {
      id: 10,
      author: 'Anjali',
      rating: 5,
      comment: 'Fresh and tasty! Perfect for my evening snack.',
      date: '2023-10-12'
    }
  ]
},
{
  id: 11,
  name: 'Artisan Ceramic Coffee Mug Set',
  description: 'Set of 4 hand-painted ceramic mugs. Microwave-safe, eco-friendly, and perfect for coffee or tea.',
  price: 35,
  category: 'Home & Kitchen',
  rating: 4.3,
  imageUrl: 'https://plus.unsplash.com/premium_photo-1719017276454-99ae8306c200?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bXVnfGVufDB8fDB8fHww',
  reviews: [
    {
      id: 7,
      author: 'Alicia',
      rating: 4,
      comment: 'Beautiful design and great quality. Makes morning coffee feel special.',
      date: '2023-09-07'
    }
  ]
},
{
  id: 12,
  name: 'Yoga Mat',
  description: 'Eco-friendly non-slip yoga mat, ideal for all types of workouts.',
  price: 35,
  category: 'Fitness',
  rating: 4.3,
  imageUrl: 'https://images.unsplash.com/photo-1624651208388-f8726eace8f2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHlvZ2ElMjBtYXR8ZW58MHx8MHx8fDA%3D',
  reviews: [
    {
      id: 9,
      author: 'Priya',
      rating: 5,
      comment: 'Comfortable and perfect grip for daily yoga.',
      date: '2024-05-10'
    }
  ]
}



]

  constructor() { }

  getProducts():Product[]{
    return this.Products
  }
  getProductById(id:number): any {
    return  this.Products.find(product=>product.id===id)
  }
}
