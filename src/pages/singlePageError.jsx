import { useRouteError } from 'react-router-dom'

const singlePageError = () => {
  const error = useRouteError()

  // return <h2>{error.message}</h2>;
  return (
    <div>
      <h2>there was an error...</h2>
      <p>{error.message}</p>
    </div>
  )
}
export default singlePageError
