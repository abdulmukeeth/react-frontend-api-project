import useFetch from "../../useFetch";

const MovieByTitle = ({ title}) => {
    console.log(title);
    const {data, loading, error } = useFetch(`https://backend-course-be5-reactbackend.vercel.app/movies/title/${title}`)
    console.log(data,loading,error);
    
    const getEmbedUrl = (url) => {
        try {
            let videoId = "";

            if (url.includes("watch?v=")) {
                videoId = url.split("watch?v=")[1];
            } else if (url.includes("youtu.be/")) {
                videoId = url.split("youtu.be/")[1];
            }

            videoId = videoId.split("&")[0];
            return `https://www.youtube.com/embed/${videoId}`;
        } catch {
            return null;
        }
    };
    return data ? (
        <div>
            <h2>{data.title}</h2>
            <strong>Movie Poster: </strong><br/><br/><img src={data.posterUrl} alt="Poster Image" style={{ width: "200px", borderRadius: "10px" }}/><br></br>
            <p><strong>Director: </strong>{data.director}</p>
            <p><strong>Country: </strong>{data.country}</p>
            <p><strong>Release Year: </strong>{data.releaseYear}</p>
            <p><strong>Rating: </strong>{data.rating}</p>
            <p><strong>Actors: </strong>{data.actors.join(", ")}</p>
            <p><strong>Awards: </strong>{data.awards}</p>
            <p><strong>Plot: </strong>{data.plot}</p>
            <strong>Movie Trailer: </strong><br/><br/><iframe width="560" height="315" src={getEmbedUrl(data.trailerUrl)} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

        </div>
    ) : (
        loading && <p>Loading...</p>
    )
};

export default MovieByTitle;
