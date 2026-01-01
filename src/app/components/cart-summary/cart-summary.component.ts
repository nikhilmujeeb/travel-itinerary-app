import { Component, OnInit } from '@angular/core';
import { TravelPackage } from '../../models/package.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart-summary',
  templateUrl: './cart-summary.component.html',
  styleUrls: ['./cart-summary.component.css'],
  standalone: true,
  imports: [CommonModule] // Removed CurrencyPipe since we're not using it
})
export class CartSummaryComponent implements OnInit {
  cart: TravelPackage[] = [];
  totalAmount: number = 0;
  isEmpty: boolean = true;
  estimatedSavings: number = 0; // New property to store calculated savings

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    const cartStr = localStorage.getItem('travelCart');
    this.cart = cartStr ? JSON.parse(cartStr) : [];
    this.totalAmount = this.cart.reduce((sum, pkg) => sum + pkg.totalCost, 0);
    this.isEmpty = this.cart.length === 0;
    this.estimatedSavings = Math.floor(this.totalAmount * 0.08); // Calculate savings here
  }

  removeFromCart(id: number) {
    this.cart = this.cart.filter(pkg => pkg.id !== id);
    localStorage.setItem('travelCart', JSON.stringify(this.cart));
    this.loadCart();
  }

  goHome() {
    this.router.navigate(['/']);
  }

  checkout() {
    alert(`Proceeding to checkout with $${this.totalAmount}\n\nThank you for choosing our travel packages!`);
  }
}