import { createContext, useState, useEffect } from "react";

export const PizzaContext = createContext();

const PizzaProvider = ({ children }) => {
    const [pizzas, setPizzas] = useState([]);
    const [pizzaId, setPizzaId] = useState("");

    useEffect(() => {
        async function getApi() {
            const res = await fetch('http://localhost:5000/api/pizzas');
            const data = await res.json();
            setPizzas(data);
        }
        getApi()
    },[]);

    return (
        <PizzaContext.Provider value={{ pizzas, pizzaId, setPizzaId}}>
            {children}
        </PizzaContext.Provider>
    )
}

export default PizzaProvider;