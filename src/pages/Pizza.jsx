import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

const Pizza = () => {
  const { id } = useParams()
  const [pizza, setPizza] = useState(null)

  useEffect(() => {
    fetch(`/api/pizzas/${id}`)
      .then(res => res.json())
      .then(data => setPizza(data))
      .catch(() => setPizza({ name: 'Pizza demo', desc: 'Descripción demo' }))
  }, [id])

  if (!pizza) return <p>Cargando...</p>

  return (
    <div>
      <h2>{pizza.name}</h2>
      <p>{pizza.desc}</p>
    </div>
  )
}

export default Pizza
