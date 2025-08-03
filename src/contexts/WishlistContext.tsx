import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { WishlistItem, Product } from '../types';
import { mockProducts } from '../data/mockData';

interface WishlistState {
  items: WishlistItem[];
}

interface WishlistContextType extends WishlistState {
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  getWishlistProducts: () => (WishlistItem & { product: Product })[];
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

type WishlistAction =
  | { type: 'ADD_TO_WISHLIST'; payload: string }
  | { type: 'REMOVE_FROM_WISHLIST'; payload: string }
  | { type: 'LOAD_WISHLIST'; payload: WishlistItem[] };

const wishlistReducer = (state: WishlistState, action: WishlistAction): WishlistState => {
  switch (action.type) {
    case 'ADD_TO_WISHLIST':
      if (state.items.some(item => item.productId === action.payload)) {
        return state;
      }
      return {
        ...state,
        items: [...state.items, { productId: action.payload, addedAt: new Date().toISOString() }]
      };
      
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        items: state.items.filter(item => item.productId !== action.payload)
      };
      
    case 'LOAD_WISHLIST':
      return {
        ...state,
        items: action.payload
      };
      
    default:
      return state;
  }
};

const initialState: WishlistState = {
  items: []
};

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(wishlistReducer, initialState);

  useEffect(() => {
    // Load wishlist from localStorage on initialization
    const storedWishlist = localStorage.getItem('wishlist');
    if (storedWishlist) {
      dispatch({ type: 'LOAD_WISHLIST', payload: JSON.parse(storedWishlist) });
    }
  }, []);

  useEffect(() => {
    // Save wishlist to localStorage whenever it changes
    localStorage.setItem('wishlist', JSON.stringify(state.items));
  }, [state.items]);

  const addToWishlist = (productId: string) => {
    dispatch({ type: 'ADD_TO_WISHLIST', payload: productId });
  };

  const removeFromWishlist = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
  };

  const isInWishlist = (productId: string) => {
    return state.items.some(item => item.productId === productId);
  };

  const getWishlistProducts = () => {
    return state.items.map(item => {
      const product = mockProducts.find(p => p.id === item.productId);
      return { ...item, product: product! };
    }).filter(item => item.product);
  };

  return (
    <WishlistContext.Provider value={{
      ...state,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      getWishlistProducts
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};