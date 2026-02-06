import { Link } from 'react-router-dom'

const pizzas = [
  { id: 1, name: 'Napolitana' },
  { id: 2, name: 'Pepperoni' }
]

const Home = () => (
  <div>
    <h1>Menú</h1>
    {pizzas.map(p => (
      <div key={p.id}>
        <Link to={`/pizza/${p.id}`}>{p.name}</Link>
      </div>
    ))}
  </div>
)

export default Home
