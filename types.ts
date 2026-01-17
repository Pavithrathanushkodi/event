
export enum EventCategory {
  MARRIAGE = 'Marriage Events',
  BIRTHDAY = 'Birthday Events',
  BABY_SHOWER = 'Baby Shower Events',
  TOUR = 'Tour Packages',
  HONEYMOON = 'Special Honeymoon Packages'
}

export interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  isPackage?: boolean;
  packageDetails?: string[];
}

export interface CartItem extends Service {
  quantity: number;
}

export interface BookingDetails {
  name: string;
  venue: string;
  date: string;
  phone: string;
}

export interface Owner {
  name: string;
  number: string;
}
