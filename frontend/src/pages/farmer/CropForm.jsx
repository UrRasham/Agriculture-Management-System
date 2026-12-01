import { useEffect, useState } from "react";
import "../../styles/crop.css";
import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import api from "../../services/api";

const CropForm = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [farms, setFarms] = useState([]);

    const [categories] = useState([
        {
            category_id: 1,
            category_name: "Cereal"
        },
        {
            category_id: 2,
            category_name: "Vegetable"
        },
        {
            category_id: 3,
            category_name: "Fruit"
        },
        {
            category_id: 4,
            category_name: "Legume"
        },
        {
            category_id: 5,
            category_name: "Cash Crop"
        },
        {
            category_id: 6,
            category_name: "Spice"
        },
        {
            category_id: 7,
            category_name: "Other"
        }
    ]);


    const [formData, setFormData] = useState({

        farm_id: "",
        category_id: "",
        crop_name: "",
        seed_type: "",
        planting_date: "",
        expected_harvest_date: "",
        crop_status: "planned",
        quantity_or_area: "",
        unit: "",
        notes: ""

    });


    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditMode);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH FARMS
    // ==========================================

    useEffect(() => {

        const loadFarms = async () => {

            try {

                const response = await api.get("/farms");

                setFarms(
                    response.data.farms || []
                );

            } catch (error) {

                console.error(
                    "Fetch farms error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load farms."
                );

            }

        };

        loadFarms();

    }, []);


    // ==========================================
    // FETCH CROP FOR EDIT
    // ==========================================

    useEffect(() => {

        if (!isEditMode) {
            return;
        }

        const loadCrop = async () => {

            try {

                const response = await api.get(
                    `/crops/${id}`
                );

                const crop = response.data.crop;

                setFormData({

                    farm_id:
                        crop.farm_id || "",

                    category_id:
                        crop.category_id || "",

                    crop_name:
                        crop.crop_name || "",

                    seed_type:
                        crop.seed_type || "",

                    planting_date:
                        crop.planting_date
                            ? crop.planting_date.substring(0, 10)
                            : "",

                    expected_harvest_date:
                        crop.expected_harvest_date
                            ? crop.expected_harvest_date.substring(0, 10)
                            : "",

                    crop_status:
                        crop.crop_status || "planned",

                    quantity_or_area:
                        crop.quantity_or_area || "",

                    unit:
                        crop.unit || "",

                    notes:
                        crop.notes || ""

                });

            } catch (error) {

                console.error(
                    "Fetch crop error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load crop."
                );

            } finally {

                setFetching(false);

            }

        };

        loadCrop();

    }, [id, isEditMode]);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value
        }));

    };


    // ==========================================
    // SUBMIT
    // ==========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        // ==========================================
        // VALIDATION
        // ==========================================

        if (!formData.farm_id) {

            setError(
                "Please select a farm."
            );

            return;

        }


        if (!formData.category_id) {

            setError(
                "Please select a crop category."
            );

            return;

        }


        if (!formData.crop_name.trim()) {

            setError(
                "Crop name is required."
            );

            return;

        }


        try {

            setLoading(true);


            const dataToSend = {

                farm_id:
                    Number(formData.farm_id),

                category_id:
                    Number(formData.category_id),

                crop_name:
                    formData.crop_name.trim(),

                seed_type:
                    formData.seed_type.trim(),

                planting_date:
                    formData.planting_date || null,

                expected_harvest_date:
                    formData.expected_harvest_date || null,

                crop_status:
                    formData.crop_status,

                quantity_or_area:
                    formData.quantity_or_area
                        ? Number(formData.quantity_or_area)
                        : null,

                unit:
                    formData.unit.trim(),

                notes:
                    formData.notes.trim()

            };


            // ==========================================
            // CREATE
            // ==========================================

            if (!isEditMode) {

                await api.post(
                    "/crops",
                    dataToSend
                );

            }


            // ==========================================
            // UPDATE
            // ==========================================

            else {

                await api.put(
                    `/crops/${id}`,
                    dataToSend
                );

            }


            // ==========================================
            // REDIRECT
            // ==========================================

            navigate("/crops");

        } catch (error) {

            console.error(
                "Save crop error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to save crop."
            );

        } finally {

            setLoading(false);

        }

    };


    // ==========================================
    // LOADING EDIT CROP
    // ==========================================

    if (fetching) {

        return (

            <div className="dashboard-card text-center">

                <p>
                    Loading crop...
                </p>

            </div>

        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div className="farm-form-page">


            {/* ==========================================
                PAGE HEADER
            ========================================== */}

            <div className="page-header">

                <div>

                    <h2>
                        {isEditMode
                            ? "Edit Crop 🌱"
                            : "Add New Crop 🌱"}
                    </h2>

                    <p>
                        {isEditMode
                            ? "Update your crop information."
                            : "Register a new crop in the system."}
                    </p>

                </div>


                <Link
                    to="/crops"
                    className="btn btn-outline-secondary"
                >
                    ← Back to Crops
                </Link>

            </div>


            {/* ==========================================
                FORM CARD
            ========================================== */}

            <div className="form-card">

                {error && (

                    <div className="alert alert-danger">

                        {error}

                    </div>

                )}


                <form onSubmit={handleSubmit}>


                    {/* FARM */}

                    <div className="mb-3">

                        <label className="form-label">
                            Farm *
                        </label>

                        <select
                            name="farm_id"
                            className="form-select"
                            value={formData.farm_id}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select farm
                            </option>

                            {farms.map((farm) => (

                                <option
                                    key={farm.farm_id}
                                    value={farm.farm_id}
                                >
                                    {farm.farm_name}
                                </option>

                            ))}

                        </select>

                    </div>


                    {/* CATEGORY */}

                    <div className="mb-3">

                        <label className="form-label">
                            Crop Category *
                        </label>

                        <select
                            name="category_id"
                            className="form-select"
                            value={formData.category_id}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select crop category
                            </option>

                            {categories.map(
                                (category) => (

                                    <option
                                        key={
                                            category.category_id
                                        }
                                        value={
                                            category.category_id
                                        }
                                    >
                                        {
                                            category.category_name
                                        }
                                    </option>

                                )
                            )}

                        </select>

                    </div>


                    {/* CROP NAME */}

                    <div className="mb-3">

                        <label className="form-label">
                            Crop Name *
                        </label>

                        <input
                            type="text"
                            name="crop_name"
                            className="form-control"
                            placeholder="e.g. Rice"
                            value={formData.crop_name}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* SEED TYPE */}

                    <div className="mb-3">

                        <label className="form-label">
                            Seed Type
                        </label>

                        <input
                            type="text"
                            name="seed_type"
                            className="form-control"
                            placeholder="e.g. Hybrid Rice Seed"
                            value={formData.seed_type}
                            onChange={handleChange}
                        />

                    </div>


                    {/* PLANTING DATE */}

                    <div className="mb-3">

                        <label className="form-label">
                            Planting Date
                        </label>

                        <input
                            type="date"
                            name="planting_date"
                            className="form-control"
                            value={formData.planting_date}
                            onChange={handleChange}
                        />

                    </div>


                    {/* EXPECTED HARVEST DATE */}

                    <div className="mb-3">

                        <label className="form-label">
                            Expected Harvest Date
                        </label>

                        <input
                            type="date"
                            name="expected_harvest_date"
                            className="form-control"
                            value={
                                formData.expected_harvest_date
                            }
                            onChange={handleChange}
                        />

                    </div>


                    {/* STATUS */}

                    <div className="mb-3">

                        <label className="form-label">
                            Crop Status
                        </label>

                        <select
                            name="crop_status"
                            className="form-select"
                            value={formData.crop_status}
                            onChange={handleChange}
                        >

                            <option value="planned">
                                Planned
                            </option>

                            <option value="growing">
                                Growing
                            </option>

                            <option value="harvested">
                                Harvested
                            </option>

                            <option value="failed">
                                Failed
                            </option>

                        </select>

                    </div>


                    {/* QUANTITY / AREA */}

                    <div className="mb-3">

                        <label className="form-label">
                            Quantity / Area
                        </label>

                        <input
                            type="number"
                            name="quantity_or_area"
                            className="form-control"
                            placeholder="e.g. 50"
                            min="0"
                            step="0.01"
                            value={
                                formData.quantity_or_area
                            }
                            onChange={handleChange}
                        />

                    </div>


                    {/* UNIT */}

                    <div className="mb-3">

                        <label className="form-label">
                            Unit
                        </label>

                        <select
                            name="unit"
                            className="form-select"
                            value={formData.unit}
                            onChange={handleChange}
                        >

                            <option value="">
                                Select unit
                            </option>

                            <option value="kg">
                                Kilogram (kg)
                            </option>

                            <option value="ton">
                                Ton
                            </option>

                            <option value="quintal">
                                Quintal
                            </option>

                            <option value="ropani">
                                Ropani
                            </option>

                            <option value="hectare">
                                Hectare
                            </option>

                            <option value="acre">
                                Acre
                            </option>

                        </select>

                    </div>


                    {/* NOTES */}

                    <div className="mb-4">

                        <label className="form-label">
                            Notes
                        </label>

                        <textarea
                            name="notes"
                            className="form-control"
                            rows="4"
                            placeholder="Add additional information about the crop..."
                            value={formData.notes}
                            onChange={handleChange}
                        />

                    </div>


                    {/* BUTTONS */}

                    <div className="form-actions">

                        <Link
                            to="/crops"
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
                                    ? "Update Crop"
                                    : "Save Crop"}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default CropForm;