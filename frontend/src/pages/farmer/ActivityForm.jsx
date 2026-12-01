import { useEffect, useState } from "react";
import "../../styles/activity.css";
import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import api from "../../services/api";

const ActivityForm = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [crops, setCrops] = useState([]);

    const [formData, setFormData] = useState({
        crop_id: "",
        activity_type: "",
        activity_date: "",
        quantity: "",
        quantity_unit: "kg",
        cost: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditMode);
    const [cropsLoading, setCropsLoading] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH CROPS
    // ==========================================

    useEffect(() => {

        const fetchCrops = async () => {

            try {

                const response = await api.get("/crops");

                setCrops(response.data.crops || []);

            } catch (error) {

                console.error(
                    "Fetch crops error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load crops."
                );

            } finally {

                setCropsLoading(false);

            }
        };

        fetchCrops();

    }, []);


    // ==========================================
    // FETCH ACTIVITY FOR EDIT
    // ==========================================

    useEffect(() => {

        if (!isEditMode) {
            return;
        }

        const fetchActivity = async () => {

            try {

                const response = await api.get(
                    `/activities/${id}`
                );

                const activity =
                    response.data.activity;

                setFormData({
                    crop_id:
                        activity.crop_id || "",
                    activity_type:
                        activity.activity_type || "",
                    activity_date:
                        activity.activity_date
                            ? activity.activity_date.substring(0, 10)
                            : "",
                    quantity:
                        activity.quantity || "",
                    quantity_unit:
                        activity.quantity_unit || "kg",
                    cost:
                        activity.cost || "",
                    description:
                        activity.description || ""
                });

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Failed to load activity."
                );

            } finally {

                setFetching(false);

            }
        };

        fetchActivity();

    }, [id, isEditMode]);


    // ==========================================
    // HANDLE CHANGE
    // ==========================================

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    // ==========================================
    // SUBMIT
    // ==========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            if (isEditMode) {

                await api.put(
                    `/activities/${id}`,
                    formData
                );

            } else {

                await api.post(
                    "/activities",
                    formData
                );

            }

            navigate("/activities");

        } catch (error) {

            console.error(
                "Save activity error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to save activity."
            );

        } finally {

            setLoading(false);

        }
    };


    if (fetching) {

        return (
            <div className="dashboard-card text-center">
                <p>
                    Loading activity...
                </p>
            </div>
        );

    }


    return (
        <div className="activity-form-page">

            <div className="page-header">

                <div>

                    <h2>
                        {isEditMode
                            ? "Edit Activity"
                            : "Add Farming Activity"}
                    </h2>

                    <p>
                        Record an activity performed
                        on your crop.
                    </p>

                </div>

                <Link
                    to="/activities"
                    className="btn btn-outline-secondary"
                >
                    ← Back to Activities
                </Link>

            </div>


            <div className="form-card">

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}


                {cropsLoading ? (

                    <div className="alert alert-info">
                        Loading your crops...
                    </div>

                ) : crops.length === 0 ? (

                    <div className="alert alert-warning">

                        <strong>
                            No crops found.
                        </strong>

                        <p className="mb-2">
                            Create a crop before
                            recording an activity.
                        </p>

                        <Link
                            to="/crops/add"
                            className="btn btn-success btn-sm"
                        >
                            + Add Crop
                        </Link>

                    </div>

                ) : (

                    <form onSubmit={handleSubmit}>

                        {/* CROP */}

                        <div className="mb-3">

                            <label className="form-label">
                                Select Crop *
                            </label>

                            <select
                                name="crop_id"
                                className="form-select"
                                value={formData.crop_id}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select your crop
                                </option>

                                {crops.map((crop) => (

                                    <option
                                        key={crop.crop_id}
                                        value={crop.crop_id}
                                    >
                                        {crop.crop_name}
                                        {" - "}
                                        {crop.farm_name}
                                    </option>

                                ))}

                            </select>

                        </div>


                        {/* ACTIVITY TYPE */}

                        <div className="mb-3">

                            <label className="form-label">
                                Activity Type *
                            </label>

                            <select
                                name="activity_type"
                                className="form-select"
                                value={
                                    formData.activity_type
                                }
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select activity
                                </option>

                                <option value="Plowing">
                                    🚜 Plowing
                                </option>

                                <option value="Sowing">
                                    🌱 Sowing
                                </option>

                                <option value="Irrigation">
                                    💧 Irrigation
                                </option>

                                <option value="Fertilizing">
                                    🧪 Fertilizing
                                </option>

                                <option value="Pest Control">
                                    🐛 Pest Control
                                </option>

                                <option value="Weeding">
                                    🌿 Weeding
                                </option>

                                <option value="Harvesting">
                                    🌾 Harvesting
                                </option>

                                <option value="Other">
                                    📋 Other
                                </option>

                            </select>

                        </div>


                        {/* DATE */}

                        <div className="mb-3">

                            <label className="form-label">
                                Activity Date *
                            </label>

                            <input
                                type="date"
                                name="activity_date"
                                className="form-control"
                                value={
                                    formData.activity_date
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>


                        {/* QUANTITY */}

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Quantity
                                </label>

                                <input
                                    type="number"
                                    name="quantity"
                                    className="form-control"
                                    min="0"
                                    step="0.01"
                                    placeholder="e.g. 25"
                                    value={
                                        formData.quantity
                                    }
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Quantity Unit
                                </label>

                                <select
                                    name="quantity_unit"
                                    className="form-select"
                                    value={
                                        formData.quantity_unit
                                    }
                                    onChange={handleChange}
                                >

                                    <option value="kg">
                                        Kilograms (kg)
                                    </option>

                                    <option value="liters">
                                        Liters
                                    </option>

                                    <option value="bags">
                                        Bags
                                    </option>

                                    <option value="pieces">
                                        Pieces
                                    </option>

                                    <option value="hours">
                                        Hours
                                    </option>

                                    <option value="other">
                                        Other
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* COST */}

                        <div className="mb-3">

                            <label className="form-label">
                                Cost (NPR)
                            </label>

                            <input
                                type="number"
                                name="cost"
                                className="form-control"
                                min="0"
                                step="0.01"
                                placeholder="e.g. 1500"
                                value={formData.cost}
                                onChange={handleChange}
                            />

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
                                placeholder="Describe the activity..."
                                value={
                                    formData.description
                                }
                                onChange={handleChange}
                            />

                        </div>


                        {/* BUTTONS */}

                        <div className="form-actions">

                            <Link
                                to="/activities"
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
                                        ? "Update Activity"
                                        : "Save Activity"}
                            </button>

                        </div>

                    </form>

                )}

            </div>

        </div>
    );
};

export default ActivityForm;