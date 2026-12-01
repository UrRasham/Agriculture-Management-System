import { useEffect, useState } from "react";
import "../../styles/farm.css";
import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import api from "../../services/api";

const FarmForm = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        farm_name: "",
        location: "",
        land_area: "",
        land_unit: "hectare",
        soil_type: "",
        irrigation_available: false,
        description: ""
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditMode);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH FARM FOR EDIT
    // ==========================================

    useEffect(() => {

        if (!isEditMode) {
            return;
        }

        const fetchFarm = async () => {

            try {

                const response = await api.get(
                    `/farms/${id}`
                );

                const farm = response.data.farm;

                setFormData({
                    farm_name: farm.farm_name || "",
                    location: farm.location || "",
                    land_area: farm.land_area || "",
                    land_unit: farm.land_unit || "hectare",
                    soil_type: farm.soil_type || "",
                    irrigation_available:
                        Boolean(farm.irrigation_available),
                    description: farm.description || ""
                });

            } catch (error) {

                console.error(
                    "Fetch farm error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load farm."
                );

            } finally {

                setFetching(false);

            }
        };

        fetchFarm();

    }, [id, isEditMode]);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]:
                type === "checkbox"
                    ? checked
                    : value
        }));

    };


    // ==========================================
    // SUBMIT
    // ==========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        // Frontend validation

        if (
            !formData.farm_name.trim() ||
            !formData.location.trim() ||
            !formData.land_area
        ) {

            setError(
                "Farm name, location and land area are required."
            );

            return;
        }


        try {

            setLoading(true);

            const dataToSend = {
                farm_name: formData.farm_name,
                location: formData.location,
                land_area: Number(formData.land_area),
                land_unit: formData.land_unit,
                soil_type: formData.soil_type,
                irrigation_available:
                    formData.irrigation_available ? 1 : 0,
                description: formData.description
            };


            if (isEditMode) {

                await api.put(
                    `/farms/${id}`,
                    dataToSend
                );

            } else {

                await api.post(
                    "/farms",
                    dataToSend
                );

            }

            navigate("/farms");

        } catch (error) {

            console.error(
                "Save farm error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to save farm."
            );

        } finally {

            setLoading(false);

        }
    };


    // ==========================================
    // LOADING EDIT FARM
    // ==========================================

    if (fetching) {

        return (
            <div className="dashboard-card text-center">

                <p>
                    Loading farm...
                </p>

            </div>
        );
    }


    // ==========================================
    // PAGE
    // ==========================================

    return (
        <div className="farm-form-page">

            {/* PAGE HEADER */}

            <div className="page-header">

                <div>

                    <h2>
                        {isEditMode
                            ? "Edit Farm"
                            : "Add New Farm"}
                    </h2>

                    <p>
                        {isEditMode
                            ? "Update your farm information."
                            : "Register a new farm in the system."}
                    </p>

                </div>

                <Link
                    to="/farms"
                    className="btn btn-outline-secondary"
                >
                    ← Back to Farms
                </Link>

            </div>


            {/* FORM CARD */}

            <div className="form-card">

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}


                <form onSubmit={handleSubmit}>

                    {/* FARM NAME */}

                    <div className="mb-3">

                        <label className="form-label">
                            Farm Name *
                        </label>

                        <input
                            type="text"
                            name="farm_name"
                            className="form-control"
                            placeholder="e.g. My Rice Farm"
                            value={formData.farm_name}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* LOCATION */}

                    <div className="mb-3">

                        <label className="form-label">
                            Location *
                        </label>

                        <input
                            type="text"
                            name="location"
                            className="form-control"
                            placeholder="e.g. Sinja, Jumla"
                            value={formData.location}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* LAND AREA */}

                    <div className="mb-3">

                        <label className="form-label">
                            Land Area *
                        </label>

                        <input
                            type="number"
                            name="land_area"
                            className="form-control"
                            placeholder="Enter land area"
                            min="0.01"
                            step="0.01"
                            value={formData.land_area}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* LAND UNIT */}

                    <div className="mb-3">

                        <label className="form-label">
                            Land Unit
                        </label>

                        <select
                            name="land_unit"
                            className="form-select"
                            value={formData.land_unit}
                            onChange={handleChange}
                        >

                            <option value="hectare">
                                Hectare
                            </option>

                            <option value="acre">
                                Acre
                            </option>

                            <option value="ropani">
                                Ropani
                            </option>

                            <option value="bigha">
                                Bigha
                            </option>

                        </select>

                    </div>


                    {/* SOIL TYPE */}

                    <div className="mb-3">

                        <label className="form-label">
                            Soil Type
                        </label>

                        <select
                            name="soil_type"
                            className="form-select"
                            value={formData.soil_type}
                            onChange={handleChange}
                        >

                            <option value="">
                                Select soil type
                            </option>

                            <option value="Loamy">
                                Loamy
                            </option>

                            <option value="Clay">
                                Clay
                            </option>

                            <option value="Sandy">
                                Sandy
                            </option>

                            <option value="Silty">
                                Silty
                            </option>

                            <option value="Peaty">
                                Peaty
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                    </div>


                    {/* IRRIGATION */}

                    <div className="mb-3">

                        <div className="form-check">

                            <input
                                type="checkbox"
                                name="irrigation_available"
                                className="form-check-input"
                                id="irrigation_available"
                                checked={
                                    formData.irrigation_available
                                }
                                onChange={handleChange}
                            />

                            <label
                                className="form-check-label"
                                htmlFor="irrigation_available"
                            >
                                Irrigation Available
                            </label>

                        </div>

                    </div>


                    {/* DESCRIPTION */}

                    <div className="mb-4">

                        <label className="form-label">
                            Description
                        </label>

                        <textarea
                            name="description"
                            className="form-control"
                            rows="4"
                            placeholder="Describe your farm..."
                            value={formData.description}
                            onChange={handleChange}
                        />

                    </div>


                    {/* BUTTONS */}

                    <div className="form-actions">

                        <Link
                            to="/farms"
                            className="btn btn-outline-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="btn btn-success"
                            disabled={loading}
                        >

                            {loading
                                ? "Saving..."
                                : isEditMode
                                    ? "Update Farm"
                                    : "Save Farm"}

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default FarmForm;