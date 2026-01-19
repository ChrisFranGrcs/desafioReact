import { createContext, useState } from "react";
import {pizzaCart} from '../utils/pizzas.js';

export const CartContext = createContext();

const CartProvider = ({children}) => {
    const [cartList,setCartList] = useState(pizzaCart);
    const [total, setTotal] = useState(0);

        return(
            <CartContext.Provider value={{cartList, setCartList, total, setTotal}}>
                {children}
            </CartContext.Provider>
        )
}

export default CartProvider;