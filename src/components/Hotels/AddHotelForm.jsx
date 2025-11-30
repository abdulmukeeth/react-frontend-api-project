import { useState } from "react";

const CATEGORY_ENUM = ["Budget", "Mid-Range", "Luxury", "Boutique", "Resort", "Other"];
const PRICE_RANGE_ENUM = ["$$ (11-30)", "$$$ (31-60)", "$$$$ (61+)", "Other"];

const AddHotelForm = () => {
    const initialFormState = {
        name: "",
        category: "",
        location: "",
        rating: "",
        website: "",
        phoneNumber: "",
        checkInTime: "",
        checkOutTime: "",
        amenities: "",
        priceRange: "",
        reservationsNeeded: false,
        isParkingAvailable: false,
        isWifiAvailable: false,
        isPoolAvailable: false,
        isSpaAvailable: false,
        isRestaurantAvailable: false,
        photos: "",
    };

    const [formData, setFormData] = useState(initialFormState);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : name === "rating"
                    ? parseFloat(value)
                    : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("https://backend-course-be5-reactbackend.vercel.app/hotels", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw "Failed to Add Hotel.";

            const data = await response.json();
            console.log("Added Hotel:", data);
            setFormData(initialFormState);
        } catch (error) {
            alert(error);
        }
    };

    return (
        <div className="card p-4 mt-4 shadow-sm">
            <h3 className="mb-3">Add New Hotel</h3>

            <form onSubmit={handleSubmit}>

                {/* NAME */}
                <div className="mb-3">
                    <label className="form-label">Hotel Name</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                {/* CATEGORY */}
                <div className="mb-3">
                    <label className="form-label">Category</label>
                    <select
                        name="category"
                        className="form-select"
                        value={formData.category}
                        onChange={handleChange}
                    >
                        <option value="">Select Category</option>
                        {CATEGORY_ENUM.map((c, i) => (
                            <option key={i} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                {/* LOCATION */}
                <div className="mb-3">
                    <label className="form-label">Location</label>
                    <input
                        type="text"
                        name="location"
                        className="form-control"
                        value={formData.location}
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

                {/* WEBSITE */}
                <div className="mb-3">
                    <label className="form-label">Website</label>
                    <input
                        type="text"
                        name="website"
                        className="form-control"
                        value={formData.website}
                        onChange={handleChange}
                    />
                </div>

                {/* PHONE NUMBER */}
                <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input
                        type="text"
                        name="phoneNumber"
                        className="form-control"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                    />
                </div>

                {/* CHECK-IN TIME */}
                <div className="mb-3">
                    <label className="form-label">Check-In Time</label>
                    <input
                        type="text"
                        name="checkInTime"
                        className="form-control"
                        value={formData.checkInTime}
                        onChange={handleChange}
                    />
                </div>

                {/* CHECK-OUT TIME */}
                <div className="mb-3">
                    <label className="form-label">Check-Out Time</label>
                    <input
                        type="text"
                        name="checkOutTime"
                        className="form-control"
                        value={formData.checkOutTime}
                        onChange={handleChange}
                    />
                </div>

                {/* AMENITIES */}
                <div className="mb-3">
                    <label className="form-label">Amenities</label>
                    <input
                        type="text"
                        name="amenities"
                        className="form-control"
                        value={formData.amenities}
                        onChange={handleChange}
                    />
                </div>

                {/* PRICE RANGE */}
                <div className="mb-3">
                    <label className="form-label">Price Range</label>
                    <select
                        name="priceRange"
                        className="form-select"
                        value={formData.priceRange}
                        onChange={handleChange}
                    >
                        <option value="">Select Price Range</option>
                        {PRICE_RANGE_ENUM.map((p, i) => (
                            <option key={i} value={p}>{p}</option>
                        ))}
                    </select>
                </div>

                {/* CHECKBOXES */}
                <div className="mb-3">
                    <label className="form-label d-block">Hotel Features</label>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            name="reservationsNeeded"
                            className="form-check-input"
                            id="reservationsNeeded"
                            checked={formData.reservationsNeeded}
                            onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="reservationsNeeded">
                            Reservations Needed
                        </label>
                    </div>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            name="isParkingAvailable"
                            className="form-check-input"
                            checked={formData.isParkingAvailable}
                            onChange={handleChange}
                        />
                        <label className="form-check-label">Parking Available</label>
                    </div>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            name="isWifiAvailable"
                            className="form-check-input"
                            checked={formData.isWifiAvailable}
                            onChange={handleChange}
                        />
                        <label className="form-check-label">Wi-Fi Available</label>
                    </div>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            name="isPoolAvailable"
                            className="form-check-input"
                            checked={formData.isPoolAvailable}
                            onChange={handleChange}
                        />
                        <label className="form-check-label">Pool Available</label>
                    </div>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            name="isSpaAvailable"
                            className="form-check-input"
                            checked={formData.isSpaAvailable}
                            onChange={handleChange}
                        />
                        <label className="form-check-label">Spa Available</label>
                    </div>

                    <div className="form-check">
                        <input
                            type="checkbox"
                            name="isRestaurantAvailable"
                            className="form-check-input"
                            checked={formData.isRestaurantAvailable}
                            onChange={handleChange}
                        />
                        <label className="form-check-label">Restaurant Available</label>
                    </div>
                </div>

                {/* PHOTOS */}
                <div className="mb-3">
                    <label className="form-label">Photos (URLs)</label>
                    <input
                        type="text"
                        name="photos"
                        className="form-control"
                        value={formData.photos}
                        onChange={handleChange}
                    />
                </div>

                {/* SUBMIT BUTTON */}
                <button type="submit" className="btn btn-warning w-100">
                    Submit
                </button>
            </form>
        </div>
    );
};

export default AddHotelForm;
