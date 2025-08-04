import { Component } from '@angular/core';
import { CartItem } from 'src/app/models/product.model';
import { CartService } from 'src/app/services/cart.service';
import { ThemeService } from 'src/app/services/theme.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  cartItemCount = 0;
  currentTheme = 'light';

  constructor(
    private cartService: CartService,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {

    // Subscribe to cart changes
    this.cartService.cartChanged.subscribe((items: CartItem[]) => {
      this.cartItemCount = items.reduce((count, item) => count + item.quantity, 0);
    });

    // Initialize count
    const cartItems = this.cartService.getCartItems();
    this.cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
    this.currentTheme = this.themeService.getCurrentTheme();
  }
}
