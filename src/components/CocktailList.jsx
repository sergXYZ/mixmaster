import React from 'react'
import CocktailCard from './CocktailCard'
import Wrapper from '../assets/wrappers/CocktailList'

const CocktailList = ({ drinks }) => {
  const fetchCocktailData = drinks.map((item) => {
    const { idDrink, strDrink, strAlcoholic, strDrinkThumb, strGlass } = item
    return {
      id: idDrink,
      name: strDrink,
      isAlcoholic: strAlcoholic,
      image: strDrinkThumb,
      glass: strGlass,
    }
  })

  if (!drinks) {
    return (
      <h4 style={{ textAlign: 'center' }}>No matching cocktails found...</h4>
    )
  }

  return (
    <div>
      <Wrapper>
        {fetchCocktailData.map((item) => {
          return <CocktailCard key={item.id} {...item} />
        })}
      </Wrapper>
    </div>
  )
}

export default CocktailList
