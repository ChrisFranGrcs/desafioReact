import Header from './Header.jsx'
import Card from './Card.jsx'
import '../assets/css/Home.css'

function Home() {
    return (
        <>
        <Header />
        <div className='gallery'>
            <Card 
                image='https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.co
m/o/pizzeria%2Fpizza-1239077_640_cl.jpg?alt=media&token=6a9a33da-5c00-49d4-9
080-784dcc87ec2c'
                title='Pizza Napolitana'
                ingredients={['mozzarella','tomates','jamón','orégano']}
                price={5950}
            />
            <Card
                image='https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.co
m/o/pizzeria%2Fcheese-164872_640_com.jpg?alt=media&token=18b2b821-4d0d-43f2-
a1c6-8c57bc388fab'
                title='Pizza Española'
                ingredients={['mozzarella','gorgonzola','parmesano','provolone']}
                price={6950}
            />
            <Card
                image='https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.co
m/o/pizzeria%2Fpizza-1239077_640_com.jpg?alt=media&token=e7cde87a-08d5-4040-
ac54-90f6c31eb3e3'
                title='Pizza Pepperoni'
                ingredients={['mozzarella','pepperoni','orégano']}
                price={6950}
            />
        </div>
        </>
    )
}

export default Home