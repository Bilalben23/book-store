import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";

//-----------------
// Types
//-----------------
export interface CartItem {
    id: number;
    title: string;
    price: number;
    quantity: number
}

interface CartState {
    items: CartItem[];
}

type CartAction =
    | { type: "ADD_ITEM", payload: CartItem }
    | { type: "REMOVE_ITEM", payload: { id: number } }
    | { type: "CLEAR_CART" }
    | { type: "INCREMENT", payload: { id: number } }
    | { type: "DECREMENT"; payload: { id: number } }



// ----------------
// Reducer
// ----------------
const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        case "ADD_ITEM": {
            // if item exists, increment instead
            const existing = state.items.find(i => i.id === action.payload.id);
            if (existing) {
                return {
                    items: state.items.map(item => item.id === action.payload.id
                        ? {
                            ...item,
                            quantity: item.quantity + action.payload.quantity
                        } : item)
                }
            }
            return { items: [...state.items, action.payload] };
        }

        case "REMOVE_ITEM":
            return {
                items: state.items.filter(item => item.id !== action.payload.id)
            }

        case "CLEAR_CART":
            return { items: [] };

        case "INCREMENT":
            return {
                items: state.items.map(item => item.id === action.payload.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item)
            }

        case "DECREMENT":
            return {
                items: state.items.map(item => item.id === action.payload.id
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity - 1)
                    } : item
                )
            }

        default:
            return state;
    }
}


// -------------
// context
// -------------
interface CartContextType extends CartState {
    addItem: (item: CartItem) => void;
    removeItem: (id: number) => void;
    clearCart: () => void;
    increment: (id: number) => void;
    decrement: (id: number) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined);



// -------------
// Helpers
// -------------

const loadInitialState = (): CartState => {
    if (typeof window !== "undefined") {

        try {
            const saved = localStorage.getItem("cart");
            if (saved) {
                const parsed = JSON.parse(saved);
                if (parsed && Array.isArray(parsed.items)) {
                    return { items: parsed.items as CartItem[] }
                }
            }
        } catch (err) {
            console.error("Failed to load cart:", err);
        }
    }
    return { items: [] };
}


// -------------
// Provider
// -------------
export function CartContextProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialState);

    // persist to localStorage whenever items change
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify({ state }));
    }, [state])


    const addItem = (item: CartItem) => dispatch({ type: "ADD_ITEM", payload: item });

    const removeItem = (id: number) => dispatch({ type: "REMOVE_ITEM", payload: { id } })

    const clearCart = () => dispatch({ type: "CLEAR_CART" });

    const increment = (id: number) => dispatch({ type: "INCREMENT", payload: { id } });

    const decrement = (id: number) => dispatch({ type: "DECREMENT", payload: { id } });

    return (
        <CartContext.Provider value={{ ...state, addItem, removeItem, clearCart, increment, decrement }}>
            {children}
        </CartContext.Provider>
    )
}


export const useCart = (): CartContextType => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartContextProvider");
    }
    return context
}