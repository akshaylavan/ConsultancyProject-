import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types
interface CartItem {
    id: string;
    name: string;
    price: number;
    image: any;
    size: string;
    color?: string;
    quantity: number;
}

interface WishlistItem {
    id: string;
    name: string;
    price: number;
    image: any;
}

interface CartContextType {
    cartItems: CartItem[];
    wishlistItems: WishlistItem[];
    addToCart: (item: Omit<CartItem, 'quantity'>) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, delta: number) => void;
    clearCart: () => void;
    addToWishlist: (item: WishlistItem) => void;
    removeFromWishlist: (id: string) => void;
    isInWishlist: (id: string) => boolean;
    moveToCart: (item: WishlistItem) => void;
    cartCount: number;
    wishlistCount: number;
    cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);

    const addToCart = (item: Omit<CartItem, 'quantity'>) => {
        setCartItems((prev) => {
            // Check if item already exists with same size
            const existingIndex = prev.findIndex(
                (i) => i.id === item.id && i.size === item.size
            );
            if (existingIndex >= 0) {
                // Increase quantity
                const updated = [...prev];
                updated[existingIndex].quantity += 1;
                return updated;
            }
            // Add new item
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id: string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    };

    const updateQuantity = (id: string, delta: number) => {
        setCartItems((prev) =>
            prev
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const addToWishlist = (item: WishlistItem) => {
        setWishlistItems((prev) => {
            if (prev.find((i) => i.id === item.id)) {
                // Already in wishlist, remove it (toggle)
                return prev.filter((i) => i.id !== item.id);
            }
            return [...prev, item];
        });
    };

    const removeFromWishlist = (id: string) => {
        setWishlistItems((prev) => prev.filter((item) => item.id !== id));
    };

    const isInWishlist = (id: string) => {
        return wishlistItems.some((item) => item.id === id);
    };

    const moveToCart = (item: WishlistItem) => {
        addToCart({ ...item, size: 'M', color: 'Default' });
        removeFromWishlist(item.id);
    };

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const wishlistCount = wishlistItems.length;
    const cartTotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                wishlistItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
                moveToCart,
                cartCount,
                wishlistCount,
                cartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
