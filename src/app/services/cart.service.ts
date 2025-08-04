import { Injectable } from '@angular/core';
import { CartItem, Product } from '../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

 private cartItems: CartItem[] = [];
  cartChanged = new BehaviorSubject<CartItem[]>([]);

  addToCart(item: CartItem) {
    const existing = this.cartItems.find(i => i.product.id === item.product.id);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      this.cartItems.push(item);
    }
    this.cartChanged.next(this.cartItems);
    console.log('Cart updated:', this.cartItems);
  }

  removeFromCart(productId: number): void {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
    this.cartChanged.next(this.cartItems);
  }

  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  clearCart(): void {
    this.cartItems = [];
    this.cartChanged.next(this.cartItems);
  }

  updateQuantity(productId: number, change: number): void {
  const item = this.cartItems.find(i => i.product.id === productId);
  if (item) {
    item.quantity += change;

    if (item.quantity <= 0) {
      this.removeFromCart(productId);
    } else {
      this.cartChanged.next(this.cartItems);
    }
  }
}

}
