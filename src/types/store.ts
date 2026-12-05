export type RouteState =
  | { page: 'home' }
  | { page: 'collection'; slug: string; searchQuery?: string }
  | { page: 'product'; id: string; storage?: string; color?: string; condition?: ConditionGrade; battery?: BatteryOption }
  | { page: 'accessories'; lastAddedSkuId?: string }
  | { page: 'cart' }
  | { page: 'checkout' }
  | { page: 'buyback' }
  | { page: 'help' }
  | { page: 'business' }
  | { page: 'about' };

export type ConditionGrade = 'Good' | 'Very Good' | 'Like New';
export type BatteryOption = 'Standard Battery' | 'New Battery';

export type DeviceShape =
  | 'iphone-modern'
  | 'iphone-pro'
  | 'samsung-s'
  | 'samsung-fold'
  | 'macbook'
  | 'laptop-win'
  | 'ipad'
  | 'watch'
  | 'audio-buds'
  | 'headphones'
  | 'vacuum-stick'
  | 'vacuum-robot'
  | 'espresso'
  | 'console-ps5'
  | 'console-switch'
  | 'vr-headset'
  | 'scooter'
  | 'drill'
  | 'canopy'
  | 'fashion-top'
  | 'fashion-sandal'
  | 'fashion-hoodie'
  | 'fashion-glasses'
  | 'fashion-bag'
  | 'cat-home-kitchen'
  | 'cat-fashion-acc'
  | 'cat-golf'
  | 'cat-skiing'
  | 'cat-baby'
  | 'accessory-case'
  | 'accessory-charger'
  | 'accessory-glass'
  | 'accessory-powerbank';

export interface ProductColorOption {
  name: string;
  hex: string;
  secondaryHex?: string;
  imageUrl?: string;
  galleryUrls?: string[];
}

export interface ProductSpecTile {
  icon: 'screen' | 'cpu' | 'camera' | 'battery' | 'storage' | 'weight';
  label: string;
  value: string;
}

export interface ProductCatalogItem {
  id: string;
  modelName: string;
  brand: string;
  categorySlug: string;
  collectionSlugs: string[];
  badge?: 'Flash Sale' | '5% EXTRA OFF';
  price: number;
  newPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  defaultStorage: string;
  storages: string[];
  defaultColor: string;
  colors: ProductColorOption[];
  defaultCondition: ConditionGrade;
  conditions: ConditionGrade[];
  defaultBattery: BatteryOption;
  supportsNewBattery?: boolean;
  simSlot?: string;
  deliveryEstimate: string;
  expressDelivery?: string;
  sellerName: string;
  sellerRating: string;
  comesWith: string[];
  protectionPrice: number;
  shape: DeviceShape;
  imageUrl: string;
  collectionImageUrl?: string;
  galleryUrls?: string[];
  releaseYear: number;
  isBestSeller?: boolean;
  shortTitle?: string;
  descriptionTitle: string;
  descriptionBody: string;
  specTiles: ProductSpecTile[];
  fullSpecs: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
}

export interface AccessoryItem {
  id: string;
  title: string;
  price: number;
  shape: DeviceShape;
  imageUrl: string;
  badge?: string;
  compatibleCategories: string[];
}

export interface CartItem {
  skuKey: string;
  productId: string;
  title: string;
  subtitle: string;
  price: number;
  newPrice: number;
  shape: DeviceShape;
  imageUrl?: string;
  colorHex: string;
  deliveryEstimate: string;
  quantity: number;
  protectionAdded: boolean;
  protectionPrice: number;
  tradeInCredit?: number;
  tradeInDeviceName?: string;
  isAccessory?: boolean;
}

export interface CategoryTile {
  slug: string;
  label: string;
  shape: DeviceShape;
  imageUrl: string;
  accentHex: string;
}

export interface CustomerStory {
  id: string;
  caption: string;
  author: string;
  handle: string;
  location: string;
  device: string;
  savedAmount: string;
  quote: string;
  image?: string;
  productId: string;
  tone: string;
}

export interface ReviewEntry {
  id: string;
  author: string;
  verified: boolean;
  rating: 5 | 4 | 3;
  date: string;
  title: string;
  body: string;
  variant: string;
}
