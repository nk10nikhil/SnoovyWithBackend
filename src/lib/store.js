import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],
      
      addToCart: (item) => {
        const { cartItems } = get();
        const existItem = cartItems.find((x) => x._id === item._id && x.variant === item.variant);

        if (existItem) {
          set({
            cartItems: cartItems.map((x) =>
              x._id === existItem._id && x.variant === existItem.variant
                ? { ...x, qty: x.qty + item.qty }
                : x
            ),
          });
        } else {
          set({ cartItems: [...cartItems, item] });
        }
      },

      removeFromCart: (id, variant) => {
        const { cartItems } = get();
        set({
          cartItems: cartItems.filter((x) => !(x._id === id && x.variant === variant)),
        });
      },

      updateQty: (id, variant, qty) => {
        const { cartItems } = get();
        set({
          cartItems: cartItems.map((x) =>
            x._id === id && x.variant === variant ? { ...x, qty } : x
          ),
        });
      },

      clearCart: () => set({ cartItems: [] }),

      cartTotal: () => {
        const { cartItems } = get();
        return cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
      },
    }),
    {
      name: 'cart-storage',
      skipHydration: true,
    }
  )
);
