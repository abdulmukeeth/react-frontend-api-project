import useFetch from "../../useFetch";
import { useState } from "react";

const Hotels = () => {
  const [successMessage, setSuccessMessage] = useState("");
  const { data, loading, error } = useFetch("https://backend-course-be5-reactbackend.vercel.app/hotels");
  console.log(data, loading, error);

  const handleDelete = async (hotelId) => {
    try {
      const response = await fetch(`https://backend-course-be5-reactbackend.vercel.app/hotels/${hotelId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw "Failed to Delete a Hotel.";
      }

      const data = await response.json();
      if (data) {
        setSuccessMessage("Hotel Deleted Successfully.");
        setTimeout(() => window.location.reload(), 800);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="mt-4">
      <h2 className="mb-4">All Hotels</h2>
      {loading && (
        <div className="alert alert-info">Loading hotels...</div>
      )}
      {error && (
        <div className="alert alert-danger">Error loading hotels.</div>
      )}
      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}
      <div className="d-flex flex-column gap-3">
        {data?.map((hotel) => (
          <div
            key={hotel._id}
            className="card p-3 d-flex flex-row justify-content-between align-items-center shadow-sm"
          >
            <div>
              <h5 className="mb-1">{hotel.name}</h5>
              <small className="text-muted">{hotel.location}</small>
            </div>

            <button
              className="btn btn-danger btn-sm px-3"
              onClick={() => handleDelete(hotel._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hotels;
