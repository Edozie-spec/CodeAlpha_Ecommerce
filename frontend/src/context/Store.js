import React, { createContext, useReducer} from 'react';

const initialState={
    userInfo: localStorage.getItem('userInfo')
        ? JSON.parse(localStorage.getItem('userInfo'))
        : null,
        cart: {
            cartItems: localStorage.getItem('cartItems')
            ? JSON.parse(localStorage.getItem('cartItems'))
            : [],
        },
};

export const Store = createContext();

function reducer (state, action){
    switch(action.type) {
        case 'CART_ADD_ITEM':{
            const newItem = action.payload;
            const existItem= state.cart.cartItems.find(
                (item) => item._id === newItem._id
            );
            const cartItems=existItem
            ? state.cart.cartItems.map((item) =>
                item._id===existItem._id ? newItem: item
        )
        : [...state.cart.cartItems, newItem];
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        return{ ...state, cart: { ...state.cart, cartItems}};
        }

        case 'CART_REMOVE_ITEM':{
            const cartItems=state.cart.cartItems.filter(
                (item)=> item._id !==action.payload
            );
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            return { ...state, cart:{ ...state.cart, cartItems}};
        }
         
        case 'CART_CLEAR':
            localStorage.removeItem('cartItems');
            return { ...state, cart: { cartIems: [] }};

            case 'USER_SIGNIN':
                localStorage.setItem('userInfo', JSON.stringify(action.payload));
                return { ...state, userInfo: action.payload};

                case 'USER_SIGNOUT':
                    localStorage.removeItem('userInfo');
                    localStorage.removeItem('cartItems');
                    return { ...state, userInfo: null, cart: {cartItems:[] } };

                    default:
                        return state;
    }
}

export function StoreProvider({children}) {
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <Store.Provider value={{state, dispatch}}>
            {children}
        </Store.Provider>
    );
}