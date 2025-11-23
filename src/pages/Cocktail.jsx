import axios from 'axios'
import React from 'react'
import { Navigate, useLoaderData, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import Wrapper from '../assets/wrappers/CocktailPage'

const singleCocktailUrl =
  'https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i='
export const loader =
  (queryClient) =>
  async ({ params }) => {
    const { id } = params
    await queryClient.ensureQueryData(cocktailQuery(id))

    return { id }
  }

const cocktailQuery = (id) => {
  return {
    queryKey: ['cocktail', id],
    queryFn: async () => {
      const { data } = await axios.get(`${singleCocktailUrl}${id}`)
      return data
    },
  }
}

const Cocktail = () => {
  const { id } = useLoaderData()
  const { data } = useQuery(cocktailQuery(id))
  const navigate = useNavigate()

  if (!data) return <Navigate to="/" />
  const singleDrink = data.drinks[0]
  const {
    strAlcoholic: alco,
    strDrink: name,
    strGlass: glass,
    strDrinkThumb: src,
    strCategory: category,
    strInstructions: instructions,
  } = singleDrink

  const validIngredients = Object.keys(singleDrink)
    .filter(
      (key) => key.startsWith('strIngredient') && singleDrink[key] !== null
    )
    .map((key) => singleDrink[key])

  console.log(validIngredients)

  return (
    <Wrapper>
      <header>
        <button onClick={() => navigate(-1)} className="btn">
          back home
        </button>
        <h3>{name}</h3>
      </header>
      <div className="drink">
        <img src={src} alt={name} className="img" />
        <div className="drink-info">
          <p>
            <span className="drink-data">Name: </span>
            {name}
          </p>
          <p>
            <span className="drink-data">Category: </span>
            {category}
          </p>
          <p>
            <span className="drink-data">Type: </span>
            {alco}
          </p>
          <p>
            <span className="drink-data">Glass: </span>
            {glass}
          </p>
          <p>
            <span className="drink-data">Ingredients: </span>
            {validIngredients.map((ing, index) => {
              return (
                <span key={ing} className="ing">
                  {ing + (index < validIngredients.length - 1 ? ', ' : '')}
                </span>
              )
            })}
          </p>
          <p>
            <span className="drink-data">Instructions: </span>
            {instructions}
          </p>
        </div>
      </div>
    </Wrapper>
  )
}

export default Cocktail
