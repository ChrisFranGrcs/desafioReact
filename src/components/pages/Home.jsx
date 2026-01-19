import Header from '../Header.jsx'
import Card from '../Card.jsx'
import '../../assets/css/Home.css'
import { useEffect, useContext } from 'react';
import { CartContext } from '../CartContext.jsx';
import { PizzaContext } from '../PizzaContext.jsx';

function Home() {
    const { cartList, setTotal} = useContext(CartContext);
    const { pizzas } = useContext(PizzaContext);
    
    useEffect(()=> {
        let cuentaTotal = cartList.reduce((lastTotal, item) => lastTotal + item.price * item.count, 0);
        setTotal(cuentaTotal);
    },[cartList, setTotal]);
    return (
        <>
        <Header />
        <div className='gallery'>
            {pizzas.map((pizza)=> {
                return (
                    <Card key={pizza.id}
                        id={pizza.id}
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