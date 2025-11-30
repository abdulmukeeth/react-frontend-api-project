import useFetch from "../../useFetch";

const BooksByAuthor = ({ author }) => {
    const {data, loading, error} = useFetch(`http://localhost:3000/books/author/${author}`);
    console.log(data, loading, error);
    return data ? (
        <div>
            <h2>Books by {author}</h2>
            <ul>
            {data.map((book) =>
                <li>{book.title}</li>
            )}
            </ul>
        </div>
    ) : (
        loading && <p>Loading...</p>
    )
}

export default BooksByAuthor;