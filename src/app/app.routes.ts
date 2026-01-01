import { Routes } from '@angular/router';
import { ItineraryHomeComponent } from './components/itinerary-home/itinerary-home.component';
import { CartSummaryComponent } from './components/cart-summary/cart-summary.component';

export const routes: Routes = [
  { path: '', component: ItineraryHomeComponent },
  { path: 'cart', component: CartSummaryComponent },
  { path: '**', redirectTo: '' }
];