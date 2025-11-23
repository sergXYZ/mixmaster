import React from 'react'
import { Link } from 'react-router-dom'
import Wrapper from '../assets/wrappers/CocktailCard'

const CocktailCard = ({ id, name, isAlcoholic, image, glass }) => {
  return (
    <Wrapper>
      <article>
        <div className="image-container">
          <img src={image} alt={name} className="img" />
        </div>
        <div className="footer">
          <h4>{name}</h4>
          <h5>{glass}</h5>
          <p>{isAlcoholic + ' drink.'}</p>
          <button className="btn">
            <Link to={'/cocktail/' + id}>Details</Link>
          </button>
        </div>
      </article>
    </Wrapper>
  )
}

export default CocktailCard
