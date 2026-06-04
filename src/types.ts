export interface EquipmentItem {
  id: string;
  name: string;
  modelNumber: string;
  brand: string;
  category: 'refrigeration' | 'cooking' | 'prep' | 'warewashing' | 'smallwares';
  price: number; // list price in USD
  specs: string[];
  dimensions: string;
  power: string;
  warranty: string;
  description: string;
  imageUrl: string;
  inStock: boolean;
  featured: boolean;
}

export interface CartItem {
  item: EquipmentItem;
  quantity: number;
}

export interface IndustryType {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tagline: string;
}

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface Brand {
  name: string;
  logoText: string;
  origin: string;
}

export interface QuoteInquiry {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  budget: string;
  projectTimeline: string;
  message: string;
  cartItems: {
    itemId: string;
    itemName: string;
    model: string;
    quantity: number;
    price: number;
  }[];
}
