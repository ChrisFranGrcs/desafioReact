import Header from './Header.jsx'
import Card from './Card.jsx'
import '../assets/css/Home.css'
import {pizzas} from '../utils/pizzas.js'

function Home() {
    return (
        <>
        <Header />
        <div className='gallery'>
            {pizzas.map((pizza,i)=> {
                return (
                    <Card key={i}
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