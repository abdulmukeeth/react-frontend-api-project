import { useState } from "react";
import Movies from "./components/Movies/Movies";
import AddMovieForm from "./components/Movies/AddMovieForm";
import Books from "./components/Books/Books";
import AddBookForm from "./components/Books/AddBookForm";
import Hotels from "./components/Hotels/Hotels";
import AddHotelForm from "./components/Hotels/AddHotelForm";

export default function App() {
  const [active, setActive] = useState("movies");

  return (
    <main className="container py-4">
      <div className="d-flex gap-3 mb-4" style={{ justifyContent: "center" }}>
        <button
          className={`btn btn-lg px-4 py-2 ${
            active === "movies" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => setActive("movies")}
        >
          Movies
        </button>

        <button
          className={`btn btn-lg px-4 py-2 ${
            active === "books" ? "btn-success" : "btn-outline-success"
          }`}
          onClick={() => setActive("books")}
        >
          Books
        </button>

        <button
          className={`btn btn-lg px-4 py-2 ${
            active === "hotels" ? "btn-warning" : "btn-outline-warning"
          }`}
          onClick={() => setActive("hotels")}
        >
          Hotels
        </button>
      </div>

      {/* MOVIES */}
      {active === "movies" && (
        <>
          <h3 className="mb-3">Movies</h3>
          <Movies />
          <AddMovieForm />
        </>
      )}
      {active === "books" && (
        <>
          <h3 className="mb-3">Books</h3>
          <Books />
          <AddBookForm />
        </>
      )}
      {active === "hotels" && (
        <>
          <h3 className="mb-3">Hotels</h3>
          <Hotels />
          <AddHotelForm />
        </>
      )}
    </main>
  );
}
