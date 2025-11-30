import useFetch from "../../useFetch";

const BooksByTitle = ({ title }) => {
    const {data, loading, error} = useFetch(`https://backend-course-be5-reactbackend.vercel.app/books/title/${title}`);
    console.log(data, loading, error);
    return data ? (
        <div>
            <h2>{data.title}</h2>
            <p><strong>Author: </strong>{data.author}</p>
            <p><strong>Release Year: </strong>{data.publishedYear}</p>
            <p><strong>Genre: </strong>{data.genre.join(", ")}</p>
        </div>
    ) : (
        loading && <p>Loading...</p>
    )
}

export default BooksByTitle;