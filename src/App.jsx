import { useState } from "react";
import { useSubscription, useApolloClient, useQuery } from '@apollo/client';
import Authors from "./components/Authors";
import Books from "./components/Books";
import NewBook from "./components/NewBook";
import LoginForm from "./components/LoginForm";
import Recommended from "./components/Recommended";
import { BOOK_ADDED, ALL_BOOKS, ME } from "./queries";
import PropTypes from 'prop-types';

// function that takes care of manipulating cache
export const updateCache = (cache, query, addedBook) => {
  cache.updateQuery(query, ({ allBooks }) => {
    return {
      allBooks: allBooks.concat(addedBook)
    }
  })
}


const App = () => {
  const [page, setPage] = useState("authors");
  const [token, setToken] = useState(localStorage.getItem('library-user-token'));
  const [errorMessage, setErrorMessage] = useState(null);
  const client = useApolloClient()
  
  const userResult = useQuery(ME, { skip: !token })
  const favoriteGenre = userResult.data?.me?.favoriteGenre

  useSubscription(BOOK_ADDED, {
    onData: ({ data, client }) => {
      const addedBook = data.data.bookAdded
      notify(`New book "${addedBook.title}" by ${addedBook.author.name} added`)
      
      updateCache(client.cache, { query: ALL_BOOKS }, addedBook)
      
      if (favoriteGenre && addedBook.genres.includes(favoriteGenre)) {
        updateCache(client.cache, { query: ALL_BOOKS, variables: { genre: favoriteGenre } }, addedBook)
      }
    }
  })

  const notify = (message) => {
    setErrorMessage(message)
    setTimeout(() => {
      setErrorMessage(null)
    }, 10000)
  }

  const logout = () => {
    setToken(null)
    localStorage.clear()
    setPage('authors')
  }

  return (
    <div>
      <div>
        <button onClick={() => setPage("authors")}>authors</button>
        <button onClick={() => setPage("books")}>books</button>
        {token && <button onClick={() => setPage("add")}>add book</button>}
        {token && <button onClick={() => setPage("recommended")}>recommended</button>}
        {token ? (
          <button onClick={logout}>logout</button>
        ) : (
          <button onClick={() => setPage("login")}>login</button>
        )}
      </div>

      <Notify errorMessage={errorMessage} />
      <Authors show={page === "authors"} setError={notify} token={token} />
      <Books show={page === "books"} />
      <NewBook show={page === "add"} setError={notify} />
      <Recommended show={page === "recommended"} />
      <LoginForm show={page === "login"} setToken={setToken} setError={notify} setPage={setPage} />
    </div>
  );
};

const Notify = ({ errorMessage }) => {
  if ( !errorMessage ) {
    return null
  }
  return (
    <div style={{color: 'red'}}>
    {errorMessage}
    </div>
  )
}

Notify.propTypes = {
  errorMessage: PropTypes.string
}

export default App;
