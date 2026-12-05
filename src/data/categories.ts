import { CategoryTile } from '@/types/store';

export const popularCategories: CategoryTile[] = [
  {
    slug: 'smartphones',
    label: 'Smartphones',
    shape: 'iphone-modern',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/smartphones.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'laptops',
    label: 'Laptops',
    shape: 'macbook',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/laptops.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'tablets',
    label: 'Tablets',
    shape: 'ipad',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/tablets.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'smartwatches',
    label: 'Smartwatches',
    shape: 'watch',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/smartwatches.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'gaming',
    label: 'Gaming',
    shape: 'console-switch',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/gaming.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'home',
    label: 'Home & Kitchen',
    shape: 'cat-home-kitchen',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/home-kitchen.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'sports',
    label: 'Sports & Fitness',
    shape: 'scooter',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/sports-fitness.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'fashion',
    label: 'Fashion & Accessories',
    shape: 'cat-fashion-acc',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/fashion-accessories.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'vacuum-cleaners',
    label: 'Vacuum Cleaners',
    shape: 'vacuum-robot',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/vacuum-cleaners.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'electronics',
    label: 'Electronics',
    shape: 'headphones',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/electronics.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'tools',
    label: 'Tools & DIY',
    shape: 'drill',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/tools-diy.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'golf',
    label: 'Golf',
    shape: 'cat-golf',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/golf.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'skiing',
    label: 'Skiing',
    shape: 'cat-skiing',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/skiing.png',
    accentHex: '#BCEFF2',
  },
  {
    slug: 'baby',
    label: 'Baby',
    shape: 'cat-baby',
    imageUrl: 'https://edge.reebelo.com/images/homepage/popular-categories-v2/baby.png',
    accentHex: '#BCEFF2',
  },
];

export const primaryNavLinks = [
  { label: 'Cyber Week', badge: '🔥', slug: 'hot-deals' },
  { label: 'iPhones', slug: 'apple-iphone' },
  { label: 'Samsung Phones', slug: 'samsung-phones' },
  { label: 'Laptops', slug: 'laptops' },
  { label: 'Tablets', slug: 'tablets' },
  { label: 'Smartwatches', slug: 'smartwatches' },
  { label: 'Home', slug: 'home' },
  { label: 'Gaming', slug: 'gaming' },
  { label: 'Fashion', slug: 'fashion' },
];

export const megaMenuDepartments = [
  {
    name: 'Electronics',
    slug: 'electronics',
    subcategories: [
      { label: 'iPhones', slug: 'apple-iphone' },
      { label: 'Samsung Galaxy Phones', slug: 'samsung-phones' },
      { label: 'MacBooks & Laptops', slug: 'laptops' },
      { label: 'iPads & Tablets', slug: 'tablets' },
      { label: 'Smartwatches', slug: 'smartwatches' },
      { label: 'Headphones & Audio', slug: 'audio' },
    ],
  },
  {
    name: 'Gaming',
    slug: 'gaming',
    subcategories: [
      { label: 'PlayStation Consoles', slug: 'gaming' },
      { label: 'Nintendo Switch', slug: 'gaming' },
      { label: 'VR Headsets', slug: 'gaming' },
      { label: 'Controllers & Accessories', slug: 'gaming' },
    ],
  },
  {
    name: 'Home & Kitchen',
    slug: 'home',
    subcategories: [
      { label: 'Robot Vacuums', slug: 'vacuum-cleaners' },
      { label: 'Cordless Stick Vacuums', slug: 'vacuum-cleaners' },
      { label: 'Coffee & Espresso Machines', slug: 'home' },
      { label: 'Air Purifiers', slug: 'home' },
    ],
  },
  {
    name: 'Tools & Home Improvement',
    slug: 'tools',
    subcategories: [
      { label: 'Cordless Power Drills', slug: 'tools' },
      { label: 'Outdoor Garden Trimmers', slug: 'tools' },
      { label: 'Workshop Gear', slug: 'tools' },
    ],
  },
  {
    name: 'Health & Beauty',
    slug: 'fashion',
    subcategories: [
      { label: 'Hair Care & Styling', slug: 'home' },
      { label: 'Fitness Trackers', slug: 'smartwatches' },
      { label: 'Sunglasses & Accessories', slug: 'fashion' },
    ],
  },
];

export const favoriteFilterTabs = [
  'Smartphones',
  'Laptops',
  'Tablets',
  'Smartwatches',
  'Audio',
  'Fashion',
  'Handbags',
  'Sports',
  'Home',
];

export interface CollectionMeta {
  slug: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  seoHeading: string;
  seoBody: string;
}

export const collectionMetaMap: Record<string, CollectionMeta> = {
  'apple-iphone': {
    slug: 'apple-iphone',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'iPhones',
    subtitle: '1 Year Warranty | 30 Days Return | 500,000+ customers',
    seoHeading: 'Explore the Best Deals on Refurbished iPhones',
    seoBody:
      'Every refurbished iPhone on Reebelo undergoes a 40+ point inspection by certified technicians. From unlocked iPhone 16 Pro Max models to budget-friendly iPhone 12 and iPhone 13 classics, enjoy guaranteed battery health, free shipping across the United States, and a 30-day risk-free trial.',
  },
  'samsung-phones': {
    slug: 'samsung-phones',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'Samsung Phones',
    subtitle: '1 Year Warranty | 30 Days Return | 500,000+ customers',
    seoHeading: 'Save Big on Unlocked Samsung Galaxy Devices',
    seoBody:
      'Discover Galaxy S24 Ultra, Galaxy S23, and Galaxy Z Fold series smartphones professionally restored to peak performance. All unlocked devices ship free with our 12-month warranty and 30-day return guarantee.',
  },
  smartphones: {
    slug: 'smartphones',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'Smartphones',
    subtitle: '1 Year Warranty | 30 Days Return | 500,000+ customers',
    seoHeading: 'Top Refurbished Smartphones Up to 70% Off',
    seoBody:
      'Shop unlocked iPhones, Samsung Galaxy, and Google Pixel flagships at a fraction of retail prices while cutting e-waste and CO₂ emissions by up to 90%.',
  },
  laptops: {
    slug: 'laptops',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'Laptops',
    subtitle: '1 Year Warranty | 30 Days Return | 500,000+ customers',
    seoHeading: 'Refurbished MacBooks & Ultrabooks Tested by Experts',
    seoBody:
      'Power through work and creative projects with certified Apple MacBook Air M1/M2, MacBook Pro, and ThinkPad laptops backed by a full 12-month warranty.',
  },
  tablets: {
    slug: 'tablets',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'Tablets',
    subtitle: '1 Year Warranty | 30 Days Return | 500,000+ customers',
    seoHeading: 'Refurbished iPads & Galaxy Tabs for Work and Play',
    seoBody:
      'Browse iPad Air, iPad 9th Gen, iPad Pro, and Galaxy Tab models tested for display clarity, touch responsiveness, and reliable battery life.',
  },
  smartwatches: {
    slug: 'smartwatches',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'Smartwatches',
    subtitle: '1 Year Warranty | 30 Days Return | 500,000+ customers',
    seoHeading: 'Smartwatches Tested for Fitness & Daily Connectivity',
    seoBody:
      'Upgrade your wrist with certified Apple Watch Series 9, Apple Watch Ultra, and Galaxy Watch models sanitized, inspected, and covered for 12 months.',
  },
  'hot-deals': {
    slug: 'hot-deals',
    titlePrefix: 'Cyber Week Sale:',
    titleHighlight: 'Up to 70% Off',
    subtitle: '1 Year Warranty | 30 Days Return | Limited-Time Flash Offers',
    seoHeading: 'Cyber Week Certified Refurbished Deals',
    seoBody:
      'Grab our sharpest Cyber Week markdowns across flagship smartphones, M-series laptops, gaming consoles, robot vacuums, and everyday tech.',
  },
  home: {
    slug: 'home',
    titlePrefix: 'Refurbished',
    titleHighlight: 'Home & Kitchen',
    subtitle: '1 Year Warranty | 30 Days Return | Quality Tested',
    seoHeading: 'Smart Home Appliances & Robot Vacuums for Less',
    seoBody:
      'Save on Roborock, Dreame, Rainbow, and DeLonghi home essentials thoroughly inspected and backed by Reebelo protection.',
  },
  gaming: {
    slug: 'gaming',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'Gaming',
    subtitle: '1 Year Warranty | 30 Days Return | Quality Tested',
    seoHeading: 'Next-Gen Consoles, Handhelds & VR Gear',
    seoBody:
      'Level up with certified PlayStation 5 Slim, Nintendo Switch, and PlayStation VR2 bundles tested for peak performance.',
  },
  sports: {
    slug: 'sports',
    titlePrefix: 'Refurbished',
    titleHighlight: 'Sports & Fitness',
    subtitle: '1 Year Warranty | 30 Days Return | Quality Tested',
    seoHeading: 'Electric Scooters, Outdoor Canopies & Fitness Tech',
    seoBody:
      'Save on NIU electric kick scooters, Segway accessories, and outdoor gear built to keep you moving sustainably.',
  },
  tools: {
    slug: 'tools',
    titlePrefix: 'Refurbished',
    titleHighlight: 'Tools & DIY',
    subtitle: '1 Year Warranty | 30 Days Return | Quality Tested',
    seoHeading: 'Power Drills, Trimmers & Pro Workshop Gear',
    seoBody:
      'Tackle any home project with RYOBI, Makita, and Simpson Strong-Tie tools inspected for torque, battery output, and reliability.',
  },
  fashion: {
    slug: 'fashion',
    titlePrefix: 'Authenticated',
    titleHighlight: 'Fashion & Accessories',
    subtitle: '30 Days Return | Authenticity Guaranteed | Verified Sellers',
    seoHeading: 'Pre-Loved Footwear, Apparel & Designer Sunglasses',
    seoBody:
      'Shop Birkenstock, Ray-Ban, Under Armour, and curated everyday fashion staples verified for quality and authenticity.',
  },
  audio: {
    slug: 'audio',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'Audio & Headphones',
    subtitle: '1 Year Warranty | 30 Days Return | Quality Tested',
    seoHeading: 'Noise-Cancelling Headphones & True Wireless Earbuds',
    seoBody:
      'Experience studio-grade sound on AirPods Pro, Sony WH-1000XM5, and Bose headphones sanitized and sound-checked by technicians.',
  },
  'vacuum-cleaners': {
    slug: 'vacuum-cleaners',
    titlePrefix: 'Refurbished',
    titleHighlight: 'Vacuum Cleaners',
    subtitle: '1 Year Warranty | 30 Days Return | Quality Tested',
    seoHeading: 'Robotic & Cordless Stick Vacuums Up to 60% Off',
    seoBody:
      'Keep floors spotless for less with certified Roborock, Dreame, and Rainbow floorcare systems.',
  },
  electronics: {
    slug: 'electronics',
    titlePrefix: 'Certified Refurbished',
    titleHighlight: 'Electronics',
    subtitle: '1 Year Warranty | 30 Days Return | 500,000+ customers',
    seoHeading: 'All Certified Refurbished Tech & Everyday Electronics',
    seoBody:
      'Browse every refurbished device across smartphones, laptops, tablets, smartwatches, audio, and gaming on Reebelo.',
  },
  handbags: {
    slug: 'handbags',
    titlePrefix: 'Authenticated',
    titleHighlight: 'Handbags & Carry',
    subtitle: '30 Days Return | Authenticity Guaranteed',
    seoHeading: 'Curated Handbags & Everyday Carry',
    seoBody: 'Discover pre-loved backpacks, totes, and travel accessories at sustainable prices.',
  },
  golf: {
    slug: 'golf',
    titlePrefix: 'Pre-Owned',
    titleHighlight: 'Golf & Outdoors',
    subtitle: '30 Days Return | Quality Checked',
    seoHeading: 'Refurbished Golf Rangefinders & Course Essentials',
    seoBody: 'Get course-ready with inspected rangefinders, GPS watches, and outdoor canopies.',
  },
  skiing: {
    slug: 'skiing',
    titlePrefix: 'Pre-Owned',
    titleHighlight: 'Skiing & Mobility',
    subtitle: '30 Days Return | Quality Checked',
    seoHeading: 'Winter & Mobility Gear for Less',
    seoBody: 'Gear up for outdoor adventure with verified action tech and mobility essentials.',
  },
  baby: {
    slug: 'baby',
    titlePrefix: 'Certified',
    titleHighlight: 'Baby & Family Gear',
    subtitle: '30 Days Return | Sanitized & Inspected',
    seoHeading: 'Inspected Baby Gear & Family Essentials',
    seoBody: 'Quality-checked strollers, monitors, and family gear from trusted brands.',
  },
};
