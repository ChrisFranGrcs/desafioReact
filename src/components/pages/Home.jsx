import Header from '../Header.jsx'
import Card from '../Card.jsx'
import '../../assets/css/Home.css'
import { useEffect, useState } from 'react';
//import {pizzas} from '../utils/pizzas.js'

function Home() {
    const [pizzas,setPizzas] = useState([]);

    
    useEffect(()=> {
        async function getApi() {
        const res = await fetch('http://localhost:5000/api/pizzas');
        const data = await res.json();
        setPizzas(data);
        }
        getApi()},[]);
    return (
        <>
        <Header />
        <div className='gallery'>
            {pizzas.map((pizza)=> {
                return (
                    <Card key={pizza.id}
                        image={pizza.img}
                        title={pizza.name}
                        desc={pizza.desc}
                        ingredients={pizza.ingredients}
                        price={pizza.price}
                    />)
                })
            }
            
        </div>
        </>
    )
}

export default Home