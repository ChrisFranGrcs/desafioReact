import { useState } from 'react'
import {pizzaCart} from '../../utils/pizzas.js'
import chilePeso from '../../utils/formatoMoneda.js'
import '../../assets/css/Cart.css'

function Cart() {
    const [cartList,setCartList] = useState(pizzaCart);
    let total = 0;

    const removeItem = (removed)=> {
        setCartList((lastCart)=>lastCart.map(item =>
            item.id === removed.id ? {...item, count: item.count - 1} : item).filter((item)=>
            item.count > 0)
        );
    }
    const addItem = (added)=> {
        setCartList((lastCart)=>lastCart.map(item =>
            item.id === added.id ? { ...item, count: item.count + 1 } : item)
        );
    }

    return (<>
        <div className='cont'>
            <h1>Detalles del pedido:</h1>
            <div className='cart'>
                {cartList.map((item)=> { 
                    total += item.price*item.count;
                    return(
                    <div key={item.id} className='cart-item'>
                        <div className='cart-item-cont name'>
                            <img src={item.img}></img>
                            <h2>{item.name}</h2>
                        </div>
                        <div className='cart-item-cont numCtrl'>
                            <p>{chilePeso.format(item.price)}</p>
                            <button className='btn-minus' onClick={()=>removeItem(item)}>-</button>
                            <p>{item.count}</p>
                            <button className='btn-plus' onClick={()=>addItem(item)}>+</button>
                        </div>
                    </div>
                )})}
            </div>
            <h2>Total: {chilePeso.format(total)}</h2>
            <button>Pagar</button>
        </div>
    </>)
 
}


export default Cart