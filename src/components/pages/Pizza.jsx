import { useState } from "react"
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import '/src/assets/css/Pizza.css'
import chilePeso from "../../utils/formatoMoneda";


function Pizza() {
    const [pizza,setPizza] = useState({});
    const {pizzaId} = useParams();
    useEffect(()=>
        {
            async function getApi() {
            const res = await fetch(`http://localhost:5000/api/pizzas/${pizzaId}`);
            const data = await res.json();
            setPizza(data);
        }
        getApi()},[]);

    return pizza.id&&(
        <>
        <div className="pizza-cont">
            <div className="pizza-preview">
                <img src={pizza.img}></img>
            </div>
            <div className="pizza-data">
                <h1>{pizza.name}</h1>
                <h2>Precio: {chilePeso.format(pizza.price)}</h2>
                <p>{pizza.desc}</p>
                <h2>Ingredientes:</h2>
                <ul>{pizza.ingredients.map((ingredient,i)=> {
                    return <><li key={i}>{ingredient}</li></>
                })}</ul>
                <div className='pizza-buttons'>
                    <button><i className="fa-solid fa-cart-plus"></i>Añadir</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default Pizza