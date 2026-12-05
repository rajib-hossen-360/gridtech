import { CustomerStory, ReviewEntry } from '@/types/store';

export const customerStories: CustomerStory[] = [
  {
    id: 'story-1',
    caption: 'all for under $1,000',
    author: 'Maya Alvarez',
    handle: '@demo.user1',
    location: 'Sample City, Demo',
    device: 'iPhone 15 + Apple Watch Series 9',
    savedAmount: 'Saved $460 vs retail',
    quote:
      'I got an unlocked iPhone 15 and Apple Watch for under $1,000 combined. Both arrived in pristine condition with 96% battery health and zero micro-scratches.',
    image:
      'https://images.pexels.com/photos/13929418/pexels-photo-13929418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    productId: 'iphone-15',
    tone: '#F4EAE6',
  },
  {
    id: 'story-2',
    caption: 'I mean just look at this Apple Watch',
    author: 'Jordan Patel',
    handle: '@demo.user2',
    location: 'Example Town, Demo',
    device: 'Apple Watch Series 9 (45mm)',
    savedAmount: 'Saved $180 vs retail',
    quote:
      'Picked the Very Good tier and honestly could not find a single mark on the OLED screen. Shipping took 2 days and the 12-month warranty sealed the deal.',
    image:
      'https://images.pexels.com/photos/7534121/pexels-photo-7534121.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    productId: 'apple-watch-s9',
    tone: '#E7F4F4',
  },
  {
    id: 'story-3',
    caption: 'oOoOoh shiny',
    author: 'Chloe Chen',
    handle: '@demo.user3',
    location: 'Testville, Demo',
    device: 'iPhone 14 Pro Max - Deep Purple',
    savedAmount: 'Saved $577 vs retail',
    quote:
      'Ordered the Deep Purple iPhone 14 Pro Max in Like New condition. Dynamic Island, ProMotion 120Hz, and camera glass look straight out of the showroom.',
    image:
      'https://images.pexels.com/photos/7383148/pexels-photo-7383148.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    productId: 'iphone-14-pro-max',
    tone: '#E8EEF5',
  },
  {
    id: 'story-4',
    caption: 'upgraded my study setup',
    author: 'Hannah Brooks',
    handle: '@demo.user4',
    location: 'Mock Bay, Demo',
    device: 'Apple MacBook Air (2020) M1',
    savedAmount: 'Saved $738 vs retail',
    quote:
      'My MacBook Air M1 handles Figma, 30 Chrome tabs, and editing effortlessly. Battery lasts all day on campus and ReebeloCare gives total peace of mind.',
    image:
      'https://images.pexels.com/photos/8788820/pexels-photo-8788820.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    productId: 'macbook-air-m1',
    tone: '#EFECE6',
  },
  {
    id: 'story-5',
    caption: 'circular tech that actually slaps',
    author: 'Devon Reyes',
    handle: '@demo.user5',
    location: 'Demo Heights, Demo',
    device: 'Sony PlayStation 5 Slim',
    savedAmount: 'Saved $150 vs retail',
    quote:
      'Everything works out of the box, super quiet fan, crisp controller, and knowing it kept another console out of landfill makes it an easy win.',
    image:
      'https://images.pexels.com/photos/12895570/pexels-photo-12895570.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    productId: 'ps5-slim',
    tone: '#E5F2EE',
  },
];

export const defaultReviews: ReviewEntry[] = [
  {
    id: 'rev-1',
    author: 'Marcus T.',
    verified: true,
    rating: 5,
    date: 'Nov 28, 2026',
    title: 'Looks brand new and battery is at 95%',
    body: 'Ordered the Good grade expecting visible wear, and honestly I had to look under a lamp to spot anything on the frame. Screen is flawless, Face ID works instantaneously, and shipping arrived a day early.',
    variant: '128GB • Unlocked • Good',
  },
  {
    id: 'rev-2',
    author: 'Elena K.',
    verified: true,
    rating: 5,
    date: 'Nov 21, 2026',
    title: 'Saved over $400 and traded in my old phone',
    body: 'The whole checkout + trade-in workflow was super smooth. Free prepaid shipping label arrived right away and payout hit within 48 hours of inspection.',
    variant: '256GB • Unlocked • Very Good',
  },
  {
    id: 'rev-3',
    author: 'David L.',
    verified: true,
    rating: 4,
    date: 'Nov 14, 2026',
    title: 'Great value, came with charging cable',
    body: 'Device works flawlessly on T-Mobile eSIM. Activated in 2 minutes. Box was eco-friendly cardboard with a solid USB-C cable included.',
    variant: '128GB • Unlocked • Like New',
  },
  {
    id: 'rev-4',
    author: 'Sophia R.',
    verified: true,
    rating: 5,
    date: 'Nov 03, 2026',
    title: 'Second time ordering from Reebelo',
    body: 'Bought my iPad here last year and came back for a phone upgrade. 12-month warranty and 30-day return policy make buying refurbished zero-stress.',
    variant: '128GB • Unlocked • Very Good',
  },
];
