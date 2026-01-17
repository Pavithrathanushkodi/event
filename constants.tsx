
import { Service, Owner, EventCategory } from './types';

export const OWNERS: Owner[] = [
  { name: 'NNM Wedding Events', number: '9025186495' },
  { name: 'TN50 Decors', number: '8870607232' }
];

export const SERVICES: Service[] = [
  // --- A-Z WEDDING PLANNING (MARRIAGE CATEGORY) ---
  {
    id: 'wedding-az-royal',
    name: 'A-Z Royal Wedding Management',
    category: EventCategory.MARRIAGE,
    price: 450000,
    isPackage: true,
    packageDetails: [
      'Complete Venue Selection & Booking',
      'Grand Stage & Hall Decoration',
      'Full Wedding Catering (Non-Veg/Veg)',
      'Bridal Makeup & Mehandi',
      'Photo & Cinematic Videography',
      'Grand Entry & Welcome Dance',
      'Crackers & Security'
    ],
    description: 'We handle every single detail of your big day so you can enjoy every moment like royalty.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'marriage-mehandi',
    name: 'Bridal Mehandi & Nail Art Artist',
    category: EventCategory.MARRIAGE,
    price: 12000,
    isPackage: true,
    packageDetails: ['Intricate Bridal Mehandi', 'Professional Nail Art', 'Bangles Stall for Guests'],
    description: 'Traditional and trending Mehandi designs with custom nail art studio.',
    image: 'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'marriage-catering',
    name: 'Grand Wedding Catering Feast',
    category: EventCategory.MARRIAGE,
    price: 17500,
    description: 'Elite catering featuring our signature Kalyana Biriyani and premium side dishes. Price per plate.',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'marriage-welcome',
    name: 'Traditional Kerala Welcome Team',
    category: EventCategory.MARRIAGE,
    price: 15000,
    isPackage: true,
    packageDetails: ['Welcome Girls in Kerala Style', 'Traditional Lamps & Flowers', 'Chendamelam (Optional add-on)'],
    description: 'A divine and grand welcoming ceremony for the bride and groom.',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'marriage-entry',
    name: 'Bride & Groom Grand Entry',
    category: EventCategory.MARRIAGE,
    price: 45000,
    isPackage: true,
    packageDetails: ['Horse Chariot / Vintage Car', 'Flower Petal Shower', 'CO2 Smoke Effects', 'Punjabi Dhol Team'],
    description: 'Make an entrance that everyone will remember forever.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'marriage-crackers',
    name: 'Sivakasi Crackers Grand Display',
    category: EventCategory.MARRIAGE,
    price: 25000,
    description: 'Professional high-altitude fireworks and ground displays for the muhurtham or reception.',
    image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&q=80&w=800'
  },

  // --- BIRTHDAY PACKAGES (TIERED) ---
  {
    id: 'bday-pack-1',
    name: 'Birthday: Simple Decor Pack',
    category: EventCategory.BIRTHDAY,
    price: 7500,
    isPackage: true,
    packageDetails: ['Backdrop Decoration', 'Balloon Arch', 'Name Board'],
    description: 'Clean and elegant decoration for a beautiful celebration.',
    image: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bday-pack-2',
    name: 'Birthday: Decor + Cake Pack',
    category: EventCategory.BIRTHDAY,
    price: 14000,
    isPackage: true,
    packageDetails: ['Full Theme Decor', 'Designer Cake (1.5kg)', 'LED Lighting'],
    description: 'Upgraded package including a customized designer cake matching your theme.',
    image: 'https://images.unsplash.com/photo-1533294160622-d5fece7e62d5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bday-pack-3',
    name: 'Birthday: Decor + Cake + Food',
    category: EventCategory.BIRTHDAY,
    price: 32000,
    isPackage: true,
    packageDetails: ['Grand 3D Decor', 'Premium Cake', 'Kids Buffet (25 pax)', 'Mascot Appearance'],
    description: 'Complete celebration solution with food, fun, and spectacular decor.',
    image: 'https://images.unsplash.com/photo-1464347744102-11db6282f854?auto=format&fit=crop&q=80&w=800'
  },

  // --- TOUR PACKAGES ---
  {
    id: 'tour-pack-kerala',
    name: '2 Days Kerala + Cochin Getaway',
    category: EventCategory.TOUR,
    price: 15500,
    isPackage: true,
    packageDetails: ['Luxury AC Transport', 'Cochin Sightseeing', 'Fort Kochi Visit', 'Resort Stay'],
    description: 'Explore the history of Cochin and the beauty of Kerala in this compact 2-day trip.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800'
  },

  // --- HONEYMOON PACKAGES ---
  {
    id: 'honey-pack-luxury',
    name: 'Royal Kerala Honeymoon Suite',
    category: EventCategory.HONEYMOON,
    price: 58000,
    isPackage: true,
    packageDetails: ['Private Houseboat Stay', 'Flower Bed Decoration', 'Candle Light Dinner', 'Private Cab Service'],
    description: 'The most romantic start to your journey together in the backwaters of Alappuzha.',
    image: 'https://images.unsplash.com/photo-1593693411515-c202e93fe20f?auto=format&fit=crop&q=80&w=800'
  }
];
