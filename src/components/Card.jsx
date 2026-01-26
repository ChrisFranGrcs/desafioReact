import '../assets/css/Card.css'
import chilePeso from '../utils/formatoMoneda.js'
import { useContext, useState } from 'react';
import { CartContext } from './CartContext.jsx';
import { PizzaContext } from './PizzaContext.jsx';
import { useNavigate } from 'react-router-dom'; 

function Card({ id, image, desc, title, ingredients, price }) {
    const { setCartList } = useContext(CartContext);
    const { pizzaId, setPizzaId } = useContext(PizzaContext);

    const addItem = () => {
        setCartList((lastCart) => {
            
            const exist = lastCart.find(item => item.id === id);
            if (exist) { 
                return lastCart.map(item => item.id === id ? { ...item, count: item.count + 1 } : item);
            }
            else {
                return [...lastCart, { id, name: title, img: image, price, count: 1 }];
            }
        });
    };

    const navigate = useNavigate(); 

    const toPizza = () => {
        setPizzaId(id);
        console.log(pizzaId);
        navigate(`/pizza/${id}`);
    }

    return (
        <div className="card">
            <div className="card-image">
                <img src={image} ></img>
            </div>
            <div className='card-body'>
                <h2>{title}</h2>
                <p className='desc'>{desc}</p>
                <h3>Ingredientes:</h3>
                <ul className="card-ingredients">{ingredients.map((ingredient, i) => {
                    return <><li key={i}>{ingredient}</li></>
                })}</ul>
                <p>{chilePeso.format(price)}</p>
            </div>
            <div className='card-buttons'>
                <button className='button--alt' onClick={toPizza}><i class="fa-solid fa-eye" ></i>Ver más</button>
                <button onClick={addItem}><i className="fa-solid fa-cart-plus"></i>Añadir</button>
            </div>
        </div>
    )
}

export default Card