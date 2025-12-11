// Category and Icon types
export type IconType = 
  | 'shopping-cart'
  | 'user'
  | 'settings'
  | 'home'
  | 'star'
  | 'heart'
  | 'folder'
  | 'tag'
  | 'box'
  | 'tool'
  | 'cpu'
  | 'monitor'
  | 'headphones'
  | 'camera'
  | 'phone';

export interface CategoryIconConfig {
  icon: IconType;
  color: string;
  backgroundColor: string;
  size?: 'small' | 'medium' | 'large';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconConfig: CategoryIconConfig;
}

// Product Assembly types
export interface ProductPart {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  iconConfig: CategoryIconConfig;
  isRequired?: boolean;
}

export interface ProductPartGroup {
  id: string;
  name: string;
  categoryId: string;
  parts: ProductPart[];
  minSelection: number;
  maxSelection: number;
}

export interface AssembledProduct {
  id: string;
  name: string;
  selectedParts: ProductPart[];
  totalPrice: number;
  createdAt: Date;
}
