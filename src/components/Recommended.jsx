import { useQuery } from "@apollo/client";
import { ALL_BOOKS, ME } from "../queries";
import PropTypes from 'prop-types';

const Recommended = (props) => {
  const userResult = useQuery(ME)
  
  const favoriteGenre = userResult.data?.me?.favoriteGenre
  const booksResult = useQuery(ALL_BOOKS, {
    variables: { genre: favoriteGenre },
    skip: !favoriteGenre
  })

  if (!props.show) {
    return null
  }

  if (userResult.loading || booksResult.loading) {
    return <div>loading...</div>
  }

  if (userResult.error) {
    return <div>Error loading user data: {userResult.error.message}</div>
  }

  if (!userResult.data?.me) {
    return <div>loading...</div>
  }

  if (!favoriteGenre) {
    return <div>No favorite genre set for recommendations</div>
  }
  
  const recommendedBooks = booksResult.data.allBooks

  return (
    <div>
      <h2>Recommendations</h2>
      <p>Books in your favorite genre <strong>{favoriteGenre}</strong></p>

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>Author</th>
            <th>Published</th>
          </tr>
          {recommendedBooks.map((book) => (
            <tr key={book.title}>
              <td>{book.title}</td>
              <td>{book.author.name}</td>
              <td>{book.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

Recommended.propTypes = {
  show: PropTypes.bool.isRequired
}

export default Recommended
