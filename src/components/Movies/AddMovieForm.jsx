import { useState } from "react";

const AddMovieForm = () => {
    const initialFormState = {
        title: "",
        releaseYear: "",
        genre: "",
        director: "",
        actors: "",
        language: "",
        country: "",
        rating: "",
        plot: "",
        awards: "",
        posterUrl: "",
        trailerUrl: "",
    };

    const [formData, setFormData] = useState(initialFormState);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]:
                name === "releaseYear" || name === "rating"
                    ? parseInt(value)
                    : value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await fetch("https://backend-course-be5-reactbackend.vercel.app/movies", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw "Failed to Add Movie.";

            const data = await response.json();
            console.log("Added Movie: ", data);

            setFormData(initialFormState);

            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: "smooth",
            });
        } catch (error) {
            alert(error);
        }
    };

    return (
        <div className="card p-4 mt-4 shadow-sm">
            <h3 className="mb-3">Add New Movie</h3>

            <form onSubmit={handleSubmit}>

                {/* TITLE */}
                <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                        type="text"
                        name="title"
                        className="form-control"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>

                {/* RELEASE YEAR */}
                <div className="mb-3">
                    <label className="form-label">Release Year</label>
                    <input
                        type="number"
                        name="releaseYear"
                        className="form-control"
                        value={formData.releaseYear}
                        onChange={handleChange}
                    />
                </div>

                {/* GENRE */}
                <div className="mb-3">
                    <label className="form-label">Genre</label>
                    <input
                        type="text"
                        name="genre"
                        className="form-control"
                        value={formData.genre}
                        onChange={handleChange}
                    />
                </div>

                {/* DIRECTOR */}
                <div className="mb-3">
                    <label className="form-label">Director</label>
                    <input
                        type="text"
                        name="director"
                        className="form-control"
                        value={formData.director}
                        onChange={handleChange}
                    />
                </div>

                {/* ACTORS */}
                <div className="mb-3">
                    <label className="form-label">Actors</label>
                    <input
                        type="text"
                        name="actors"
                        className="form-control"
                        value={formData.actors}
                        onChange={handleChange}
                    />
                </div>

                {/* LANGUAGE */}
                <div className="mb-3">
                    <label className="form-label">Language</label>
                    <input
                        type="text"
                        name="language"
                        className="form-control"
                        value={formData.language}
                        onChange={handleChange}
                    />
                </div>

                {/* COUNTRY */}
                <div className="mb-3">
                    <label className="form-label">Country</label>
                    <input
                        type="text"
                        name="country"
                        className="form-control"
                        value={formData.country}
                        onChange={handleChange}
                    />
                </div>

                {/* RATING */}
                <div className="mb-3">
                    <label className="form-label">Rating</label>
                    <input
                        type="number"
                        name="rating"
                        className="form-control"
                        value={formData.rating}
                        onChange={handleChange}
                    />
                </div>

                {/* PLOT */}
                <div className="mb-3">
                    <label className="form-label">Plot</label>
                    <textarea
                        name="plot"
                        className="form-control"
                        rows="2"
                        value={formData.plot}
                        onChange={handleChange}
                    ></textarea>
                </div>

                {/* AWARDS */}
                <div className="mb-3">
                    <label className="form-label">Awards</label>
                    <input
                        type="text"
                        name="awards"
                        className="form-control"
                        value={formData.awards}
                        onChange={handleChange}
                    />
                </div>

                {/* POSTER URL */}
                <div className="mb-3">
                    <label className="form-label">Poster URL</label>
                    <input
                        type="text"
                        name="posterUrl"
                        className="form-control"
                        value={formData.posterUrl}
                        onChange={handleChange}
                    />
                </div>

                {/* TRAILER URL */}
                <div className="mb-3">
                    <label className="form-label">Trailer URL</label>
                    <input
                        type="text"
                        name="trailerUrl"
                        className="form-control"
                        value={formData.trailerUrl}
                        onChange={handleChange}
                    />
                </div>

                {/* SUBMIT BUTTON */}
                <button type="submit" className="btn btn-primary w-100 mt-2">
                    Submit
                </button>
            </form>
        </div>
    );
};

export default AddMovieForm;
