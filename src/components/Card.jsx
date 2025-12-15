import '../assets/css/Card.css'
import chilePeso from '../utils/formatoMoneda.js'

function Card({image,desc,title,ingredients,price}) {
    
    return (
        <div className="card">
            <div className="card-image">
                <img src={image} ></img>
            </div>
            <div className='card-body'>
                <h2>{title}</h2>
                <p className='desc'>{desc}</p>
                <h3>Ingredientes:</h3>
                <ul className="card-ingredients">{ingredients.map((ingredient,i) => {
                    return <><li key={i}>{ingredient}</li></>
                })}</ul>
                <p>{chilePeso.format(price)}</p>
            </div>
            <div className='card-buttons'>
                <button className='button--alt'><i class="fa-solid fa-eye"></i>Ver más</button>
                <button><i className="fa-solid fa-cart-plus"></i>Añadir</button>
            </div>
        </div>
    )
}

export default Card