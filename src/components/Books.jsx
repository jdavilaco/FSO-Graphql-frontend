import { useState } from "react";
import { ALL_BOOKS } from "../queries";
import { useQuery } from "@apollo/client";

const Books = (props) => {
  const [selectedGenre, setSelectedGenre] = useState(null)
  
  const allBooksResult = useQuery(ALL_BOOKS)
  const filteredResult = useQuery(ALL_BOOKS, {
    variables: { genre: selectedGenre },
    skip: !selectedGenre
  })
  
  if (allBooksResult.loading) {
    return <div>loading...</div>
  }

  // eslint-disable-next-line react/prop-types
  if (!props.show) {
    return null
  }

  const allBooks = allBooksResult.data.allBooks
  const allGenres = [...new Set(allBooks.flatMap(book => book.genres))]
  
  const displayBooks = selectedGenre ? filteredResult.data?.allBooks || [] : allBooks

  return (
    <div>
      <h2>Books</h2>
      
      <div>
        <label style={{marginRight: '10px'}}>
          <input
            type="radio"
            name="genre"
            checked={!selectedGenre}
            onChange={() => setSelectedGenre(null)}
          />
          All genres
        </label>
        {allGenres.map(genre => (
          <label key={genre} style={{marginRight: '10px'}}>
            <input
              type="radio"
              name="genre"
              checked={selectedGenre === genre}
              onChange={() => setSelectedGenre(genre)}
            />
            {genre}
          </label>
        ))}
      </div>
      
      {selectedGenre && (
        <p><strong>Genre filtered: {selectedGenre}</strong></p>
      )}

      <table>
        <tbody>
          <tr>
            <th></th>
            <th>Author</th>
            <th>Published</th>
          </tr>
          {displayBooks.map((a) => (
            <tr key={a.title}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Books
