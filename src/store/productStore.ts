import { create } from 'zustand';

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  description?: string;
}

interface ProductStore {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  removeProduct: (id: number) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  
  addProduct: (product) => {
    const newProduct = {
      ...product,
      id: Date.now(), // temporary ID
    };
    set((state) => ({
      products: [...state.products, newProduct],
    }));
  },
  
  removeProduct: (id) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },
}));