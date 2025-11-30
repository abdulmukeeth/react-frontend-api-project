import useFetch from "../../useFetch";

const BooksByAuthor = ({ author }) => {
    const {data, loading, error} = useFetch(`https://backend-course-be5-reactbackend.vercel.app/books/author/${author}`);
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