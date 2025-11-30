import { useState } from "react";

const AddBookForm = () => {
    const initialFormState = {
        title: "",
        author: "",
        publishedYear: "",
        genre: "",
        language: "",
        country: "",
        rating: "",
        summary: "",
        coverImageUrl: "",
    };

    const [formData, setFormData] = useState(initialFormState);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]:
                name === "publishedYear" || name === "rating"
                    ? parseInt(value)
                    : value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await fetch("https://backend-course-be5-reactbackend.vercel.app/books", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw "Failed to Add Book.";

            const data = await response.json();
            console.log("Added Book: ", data);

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
            <h3 className="mb-3">Add New Book</h3>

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

                {/* AUTHOR */}
                <div className="mb-3">
                    <label className="form-label">Author</label>
                    <input
                        type="text"
                        name="author"
                        className="form-control"
                        value={formData.author}
                        onChange={handleChange}
                    />
                </div>

                {/* PUBLISHED YEAR */}
                <div className="mb-3">
                    <label className="form-label">Published Year</label>
                    <input
                        type="number"
                        name="publishedYear"
                        className="form-control"
                        value={formData.publishedYear}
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

                {/* SUMMARY */}
                <div className="mb-3">
                    <label className="form-label">Summary</label>
                    <textarea
                        name="summary"
                        className="form-control"
                        rows="2"
                        value={formData.summary}
                        onChange={handleChange}
                    ></textarea>
                </div>

                {/* COVER IMAGE */}
                <div className="mb-3">
                    <label className="form-label">Cover Image URL</label>
                    <input
                        type="text"
                        name="coverImageUrl"
                        className="form-control"
                        value={formData.coverImageUrl}
                        onChange={handleChange}
                    />
                </div>

                {/* SUBMIT BUTTON */}
                <button type="submit" className="btn btn-success w-100 mt-2">
                    Submit
                </button>
            </form>
        </div>
    );
};

export default AddBookForm;
