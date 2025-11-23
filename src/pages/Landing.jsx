import React from 'react'
import { useLoaderData } from 'react-router-dom'
import axios from 'axios'
import CocktailList from '../components/CocktailList'
import SearchForm from '../components/SearchForm'
import { useQuery } from '@tanstack/react-query'

const cocktailsApiUrl =
  'https://www.thecocktaildb.com/api/json/v1/1/search.php?s='

export const loader =
  (queryClient) =>
  async ({ request }) => {
    const url = new URL(request.url)

    const searchTerm = url.searchParams.get('search') || 'a'
    await queryClient.ensureQueryData(cocktailsQueryList(searchTerm))
    console.log(queryClient)

    return { searchTerm }
  }

const cocktailsQueryList = (searchTerm) => {
  return {
    queryKey: ['search', searchTerm || 'all'],
    queryFn: async () => {
      const response = await axios.get(`${cocktailsApiUrl}${searchTerm}`)
      return response.data.drinks
    },
  }
}

const Landing = () => {
  const { searchTerm } = useLoaderData()
  const { data: drinks } = useQuery(cocktailsQueryList(searchTerm))

  return (
    <section>
      <h2>Landing</h2>
      <SearchForm searchTerm={searchTerm} />
      <CocktailList drinks={drinks} />
    </section>
  )
}

export default Landing
