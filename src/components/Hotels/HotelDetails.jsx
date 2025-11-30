import useFetch from "../../useFetch";

const HotelDetails = ({hotelName}) => {
     const {data, loading, error} = useFetch(`https://backend-course-be5-reactbackend.vercel.app/hotels/${hotelName}`);
    console.log(data, loading, error);
    return data ? (
        <>
        <h1>{data.name}</h1>
        <p><strong>Location: </strong>{data.location}</p>
        <p><strong>Rating: </strong>{data.rating}</p>
        <p><strong>Price Range: </strong>{data.priceRange}</p>
        </>
    ) : (
        loading && <p>Loading...</p>
    )
}

export default HotelDetails;