import { useState } from "react";
import useFetch from "../../useFetch"
const Books = () => {
  const [successMessage, setSuccessMessage] = useState("");
  const { data, loading } = useFetch("https://backend-course-be5-reactbackend.vercel.app/books");

  const handleDelete = async (bookId) => {
    try{
      const response = await fetch(`https://backend-course-be5-reactbackend.vercel.app/books/${bookId}`, 
        {
          method: "DELETE",
        },
      );
      if(!response.ok){
        throw "Failed to Delete a Book."
      }
      const data = await response.json();
      if(data){
        setSuccessMessage("Book Deleted Successfully.");
        window.location.reload();
      }
    } catch(error){
      console.log(error);
    }
  }

  return (
    <div>
    <h2>All Books</h2>
      {loading && <p>Loading...</p>}
      {data?.error && <p>Error: {data?.error}</p>}
      <ul>
        {data?.map((book) => (
          <li key={book._id}>
            {book.title}
            <button onClick={() => handleDelete(book._id)}>Delete</button>
         </li>
        ))}
      </ul>
      <p>{successMessage}</p>
    </div>
  );
};

export default Books;
