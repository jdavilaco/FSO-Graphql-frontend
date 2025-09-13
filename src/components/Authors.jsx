import { ALL_AUTHORS } from "../queries";
import { useQuery } from "@apollo/client";
import BirthyearForm from "./BirthyearForm";


const Authors = (props) => {
  const result = useQuery(ALL_AUTHORS)
  if (result.loading) {
    return <div>loading...</div>
  }

  // eslint-disable-next-line react/prop-types
  if (!props.show) {
    return null
  }


  const authors = result.data.allAuthors

  return (
    <div>
      <h2>Authors</h2>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>born</th>
            <th>books</th>
          </tr>
          {authors.map((a) => (
            <tr key={a.name}>
              <td>{a.name}</td>
              <td>{a.born}</td>
              <td>{a.bookCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <BirthyearForm authors={authors} token={props.token} />
    </div>
  )
}

export default Authors
