export interface TravelPackage {
  id: number;
  destination: string;
  country: string;
  place: string;
  foodPreference: 'Veg' | 'Non-Veg' | 'Both';
  activities: string[];
  hotelType: string;
  nights: number;
  flightCharges: number;
  totalCost: number;
}