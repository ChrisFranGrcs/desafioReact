import chilePeso from '../../utils/formatoMoneda.js';
import { useContext, useEffect } from 'react';
import { CartContext } from '../CartContext.jsx';
import { UserContext } from '../UserContext.jsx';
import '../../assets/css/Cart.css';


function Cart() {
    const { cartList, setCartList, total, setTotal } = useContext(CartContext);
    const { userToken, getUserProfile, user } = useContext(UserContext)

    const removeItem = (removed) => {
        setCartList((lastCart) => lastCart.map(item =>
            item.id === removed.id ? { ...item, count: item.count - 1 } : item).filter((item) =>
                item.count > 0)
        );
    }
    const addItem = (added) => {
        setCartList((lastCart) => lastCart.map(item =>
            item.id === added.id ? { ...item, count: item.count + 1 } : item)
        );
    }
    const handleCheckout = async () => {
        
        const response = await fetch("http://localhost:5000/api/checkouts", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userToken}`
            },
            body: JSON.stringify({ "cart": cartList })
        })

        const data = await response.json();
        alert(data?.error || 'Compra Realizada!');
    };
    useEffect(() => {
        getUserProfile(userToken);
    }, []);

    useEffect(() => {
        let cuentaTotal = cartList.reduce((lastTotal, item) => lastTotal + item.price * item.count, 0);
        setTotal(cuentaTotal);
    }, [cartList, setTotal]);

    return (<>
        <div className='cont'>
            <h1>Detalles del pedido:</h1>
            <div className='cart'>
                {cartList.map((item) => {
                    return (
                        <div key={item.id} className='cart-item'>
                            <div className='cart-item-cont name'>
                                <img src={item.img}></img>
                                <h2>{item.name}</h2>
                            </div>
                            <div className='cart-item-cont numCtrl'>
                                <p>{chilePeso.format(item.price)}</p>
                                <button className='btn-minus' onClick={() => removeItem(item)}>-</button>
                                <p>{item.count}</p>
                                <button className='btn-plus' onClick={() => addItem(item)}>+</button>
                            </div>
                        </div>
                    )
                })}
            </div>
            <h2>Total: {chilePeso.format(total)}</h2>
            {userToken != undefined ? <button type='submit' onClick={handleCheckout} className='pay-btn'>Pagar</button> : <></>}
        </div>
    </>)

}


export default Cart