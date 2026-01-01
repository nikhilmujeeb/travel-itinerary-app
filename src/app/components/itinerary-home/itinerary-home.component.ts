import { Component, OnInit } from '@angular/core';
import { TravelPackage } from '../../models/package.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-itinerary-home',
  templateUrl: './itinerary-home.component.html',
  styleUrls: ['./itinerary-home.component.css'],
  standalone: true,
  imports: [FormsModule]
})
export class ItineraryHomeComponent implements OnInit {
  packages: TravelPackage[] = [
    {
      id: 1,
      destination: 'Paris',
      country: 'France',
      place: 'Paris',
      foodPreference: 'Both',
      activities: ['Museum Tour', 'Seine Cruise', 'Eiffel Tower Visit'],
      hotelType: '4-Star Luxury Hotel',
      nights: 5,
      flightCharges: 800,
      totalCost: 2200,
    },
    {
      id: 2,
      destination: 'Paris',
      country: 'France',
      place: 'Paris',
      foodPreference: 'Veg',
      activities: ['Eiffel Tower', 'Louvre Visit', 'Notre Dame Tour'],
      hotelType: '3-Star Boutique Hotel',
      nights: 4,
      flightCharges: 750,
      totalCost: 1600,
    },
    {
      id: 3,
      destination: 'Tokyo',
      country: 'Japan',
      place: 'Tokyo',
      foodPreference: 'Both',
      activities: ['Sushi Making', 'Mount Fuji Day Trip', 'Tsukiji Market Tour'],
      hotelType: '5-Star Resort',
      nights: 6,
      flightCharges: 1200,
      totalCost: 3500,
    },
    {
      id: 4,
      destination: 'Bali',
      country: 'Indonesia',
      place: 'Ubud',
      foodPreference: 'Veg',
      activities: ['Yoga Retreat', 'Rice Terrace Walk', 'Temple Tour'],
      hotelType: 'Luxury Villa Resort',
      nights: 7,
      flightCharges: 900,
      totalCost: 2400,
    },
    {
      id: 5,
      destination: 'New York',
      country: 'USA',
      place: 'Manhattan',
      foodPreference: 'Both',
      activities: ['Broadway Show', 'Statue of Liberty', 'Central Park Bike Tour'],
      hotelType: '4-Star Midtown Hotel',
      nights: 5,
      flightCharges: 650,
      totalCost: 1950,
    },
    {
      id: 6,
      destination: 'Rome',
      country: 'Italy',
      place: 'Rome',
      foodPreference: 'Non-Veg',
      activities: ['Colosseum Tour', 'Vatican Museum', 'Pasta Making Class'],
      hotelType: 'Historic Boutique Hotel',
      nights: 4,
      flightCharges: 780,
      totalCost: 1850,
    },
  ];

  destinations: string[] = [];
  selectedDestination: string = '';
  filteredPackages: TravelPackage[] = [];
  featuredPackage: TravelPackage | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    this.destinations = ['All Destinations', ...new Set(this.packages.map(p => p.destination))];
    this.selectedDestination = this.destinations[0];
    
    // Set featured package (highest cost)
    this.featuredPackage = [...this.packages].sort((a, b) => b.totalCost - a.totalCost)[0];
    
    this.applyFilter();
  }

  onDestinationChange() {
    this.applyFilter();
  }

  applyFilter() {
    if (this.selectedDestination === 'All Destinations') {
      this.filteredPackages = this.packages;
    } else {
      this.filteredPackages = this.packages.filter(
        p => p.destination === this.selectedDestination
      );
    }
  }

  addToCart(pkg: TravelPackage) {
    const cart = this.getCart();
    const exists = cart.some(item => item.id === pkg.id);
    if (!exists) {
      cart.push(pkg);
      localStorage.setItem('travelCart', JSON.stringify(cart));
      this.showNotification(`${pkg.place} package added to cart!`);
    } else {
      this.showNotification('This package is already in your cart');
    }
  }

  getCart(): TravelPackage[] {
    const cart = localStorage.getItem('travelCart');
    return cart ? JSON.parse(cart) : [];
  }

  getCartCount(): number {
    return this.getCart().length;
  }

  viewCart() {
    this.router.navigate(['/cart']);
  }

  showNotification(message: string) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  getFoodIcon(preference: string): string {
    switch(preference.toLowerCase()) {
      case 'veg': return '🥗';
      case 'non-veg': return '🍖';
      case 'both': return '🍽️';
      default: return '🍴';
    }
  }

  getHotelStars(hotelType: string): number {
    if (hotelType.includes('5-Star')) return 5;
    if (hotelType.includes('4-Star')) return 4;
    if (hotelType.includes('3-Star')) return 3;
    return 2;
  }
}