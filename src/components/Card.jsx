import '../assets/css/Card.css'

function Card({image,title,ingredients,price}) {
    let chilePeso = new Intl.NumberFormat(
    "es-CL",
    {style: "currency",
    currency: "CLP"}
    );
    return (
        <div className="card">
            <div className="card-image">
                <img src={image} ></img>
            </div>
            <div>
                <h2>{title}</h2>
                <h3>Ingredientes:</h3>
                <p className="card-ingredients">{ingredients.map((ingredient,i) => {
                    return <><span key={i}>{ingredient}</span></>
                })}</p>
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