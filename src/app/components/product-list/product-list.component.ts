import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/product.model';
import { CartService } from 'src/app/services/cart.service';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  search = '';
  selectedCategory = '';
  sortOption = '';

  constructor(private productService: ProductService, private router: Router, private cartService: CartService) { }


  ngOnInit(): void {
    this.products = this.productService.getProducts();
    this.filteredProducts = [...this.products];
  }

  filterProducts() {
    this.filteredProducts = this.products
      .filter(p =>
        (p.name.toLowerCase().includes(this.search.toLowerCase()) || this.search === '') &&
        (p.category === this.selectedCategory || this.selectedCategory === '')
      )
      .sort((a, b) => {
        if (this.sortOption === 'price') return a.price - b.price;
        if (this.sortOption === 'rating') return b.rating - a.rating;
        return 0;
      });
  }

  viewDetails(id: number) {
    this.router.navigate(['/product', id]);
  }

  addToCart(product: Product) {
    debugger
    console.log('Adding to cart:', product);
    const cartItem = { product, quantity: 1 };
    this.cartService.addToCart(cartItem);
  }
}
