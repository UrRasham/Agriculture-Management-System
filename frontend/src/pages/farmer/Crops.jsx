import { useEffect, useState } from "react";
import "../../styles/crop.css";
import { Link } from "react-router-dom";
import api from "../../services/api";

const Crops = () => {

    const [crops, setCrops] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
// FETCH ALL CROPS
// ==========================================

const fetchCrops = async () => {

    try {

        setError("");

        const response = await api.get("/crops");

        console.log("Crops API response:", response.data);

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

        setLoading(false);

    }
};


// ==========================================
// LOAD CROPS WHEN PAGE OPENS
// ==========================================

useEffect(() => {

    const loadCrops = async () => {
        await fetchCrops();
    };

    loadCrops();

}, []);


    // ==========================================
    // DELETE CROP
    // ==========================================

    const handleDelete = async (cropId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this crop?"
        );

        if (!confirmed) {
            return;
        }


        try {

            await api.delete(
                `/crops/${cropId}`
            );


            setCrops((currentCrops) =>
                currentCrops.filter(
                    (crop) =>
                        crop.crop_id !== cropId
                )
            );


        } catch (error) {

            console.error(
                "Delete crop error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to delete crop."
            );

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="crops-page">

                <div className="page-header">

                    <div>

                        <h2>
                            My Crops 🌱
                        </h2>

                        <p>
                            Manage and monitor all your crops.
                        </p>

                    </div>

                </div>


                <div className="dashboard-card text-center">

                    <p className="mb-0">
                        Loading crops...
                    </p>

                </div>

            </div>

        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div className="crops-page">


            {/* ==========================================
                PAGE HEADER
            ========================================== */}

            <div className="page-header">

                <div>

                    <h2>
                        My Crops 🌱
                    </h2>

                    <p>
                        Manage and monitor all your registered crops.
                    </p>

                </div>


                <Link
                    to="/crops/add"
                    className="btn btn-success"
                >
                    + Add Crop
                </Link>

            </div>


            {/* ==========================================
                ERROR MESSAGE
            ========================================== */}

            {error && (

                <div className="alert alert-danger">

                    {error}

                </div>

            )}


            {/* ==========================================
                EMPTY STATE
            ========================================== */}

            {crops.length === 0 ? (

                <div className="empty-state">

                    <div className="empty-icon">
                        🌱
                    </div>

                    <h4>
                        No Crops Added Yet
                    </h4>

                    <p>
                        Start by adding your first crop.
                    </p>

                    <Link
                        to="/crops/add"
                        className="btn btn-success"
                    >
                        + Add Your First Crop
                    </Link>

                </div>

            ) : (


                /* ==========================================
                   CROP CARDS
                ========================================== */

                <div className="farm-grid">

                    {crops.map((crop) => (

                        <div
                            className="farm-card"
                            key={crop.crop_id}
                        >


                            {/* CROP HEADER */}

                            <div className="farm-card-header">

                                <div className="farm-icon">
                                    🌱
                                </div>


                                <div>

                                    <h5>
                                        {crop.crop_name}
                                    </h5>

                                    <span>
                                        🚜{" "}
                                        {crop.farm_name ||
                                            `Farm #${crop.farm_id}`}
                                    </span>

                                </div>

                            </div>


                            {/* CROP DETAILS */}

                            <div className="farm-details">

                                <div>

                                    <small>
                                        Category
                                    </small>

                                    <strong>
                                        {crop.category_id
                                            ? `Category #${crop.category_id}`
                                            : "N/A"}
                                    </strong>

                                </div>


                                <div>

                                    <small>
                                        Seed Type
                                    </small>

                                    <strong>
                                        {crop.seed_type ||
                                            "N/A"}
                                    </strong>

                                </div>

                            </div>


                            {/* DATES */}

                            <div className="farm-details">

                                <div>

                                    <small>
                                        Planting Date
                                    </small>

                                    <strong>
                                        {crop.planting_date
                                            ? new Date(
                                                crop.planting_date
                                            ).toLocaleDateString()
                                            : "N/A"}
                                    </strong>

                                </div>


                                <div>

                                    <small>
                                        Expected Harvest
                                    </small>

                                    <strong>
                                        {crop.expected_harvest_date
                                            ? new Date(
                                                crop.expected_harvest_date
                                            ).toLocaleDateString()
                                            : "N/A"}
                                    </strong>

                                </div>

                            </div>


                            {/* QUANTITY AND STATUS */}

                            <div className="farm-details">

                                <div>

                                    <small>
                                        Quantity / Area
                                    </small>

                                    <strong>
                                        {crop.quantity_or_area
                                            ? `${crop.quantity_or_area} ${crop.unit || ""}`
                                            : "N/A"}
                                    </strong>

                                </div>


                                <div>

                                    <small>
                                        Status
                                    </small>

                                    <strong>
                                        {crop.crop_status ||
                                            "N/A"}
                                    </strong>

                                </div>

                            </div>


                            {/* NOTES */}

                            {crop.notes && (

                                <p className="farm-description">
                                    {crop.notes}
                                </p>

                            )}


                            {/* ACTIONS */}

                            <div className="farm-actions">

                                <Link
                                    to={`/crops/${crop.crop_id}`}
                                    className="btn btn-outline-success btn-sm"
                                >
                                    View
                                </Link>


                                <Link
                                    to={`/crops/edit/${crop.crop_id}`}
                                    className="btn btn-outline-primary btn-sm"
                                >
                                    Edit
                                </Link>


                                <button
                                    type="button"
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() =>
                                        handleDelete(
                                            crop.crop_id
                                        )
                                    }
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

};

export default Crops;