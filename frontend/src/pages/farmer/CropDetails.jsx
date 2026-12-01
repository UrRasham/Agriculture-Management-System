import { useEffect, useState } from "react";
import "../../styles/crop.css";
import {
    Link,
    useParams
} from "react-router-dom";

import api from "../../services/api";


const CropDetails = () => {

    const { id } = useParams();

    const [crop, setCrop] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH CROP DETAILS
    // ==========================================

    useEffect(() => {

        const loadCrop = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await api.get(
                    `/crops/${id}`
                );

                console.log(
                    "Crop details response:",
                    response.data
                );

                setCrop(
                    response.data.crop
                );

            } catch (error) {

                console.error(
                    "Fetch crop details error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load crop details."
                );

            } finally {

                setLoading(false);

            }

        };

        loadCrop();

    }, [id]);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="crop-details-page">

                <div className="dashboard-card text-center">

                    <p className="mb-0">
                        Loading crop details...
                    </p>

                </div>

            </div>

        );

    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (

            <div className="crop-details-page">

                <div className="page-header">

                    <div>

                        <h2>
                            Crop Details 🌱
                        </h2>

                    </div>

                    <Link
                        to="/crops"
                        className="btn btn-outline-secondary"
                    >
                        ← Back to Crops
                    </Link>

                </div>


                <div className="alert alert-danger">

                    {error}

                </div>

            </div>

        );

    }


    // ==========================================
    // CROP NOT FOUND
    // ==========================================

    if (!crop) {

        return (

            <div className="crop-details-page">

                <div className="alert alert-warning">

                    Crop not found.

                </div>

                <Link
                    to="/crops"
                    className="btn btn-success"
                >
                    ← Back to Crops
                </Link>

            </div>

        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div className="crop-details-page">


            {/* ==========================================
                PAGE HEADER
            ========================================== */}

            <div className="page-header">

                <div>

                    <h2>
                        {crop.crop_name} 🌱
                    </h2>

                    <p>
                        View complete information about this crop.
                    </p>

                </div>


                <div>

                    <Link
                        to="/crops"
                        className="btn btn-outline-secondary me-2"
                    >
                        ← Back to Crops
                    </Link>

                    <Link
                        to={`/crops/edit/${crop.crop_id}`}
                        className="btn btn-primary"
                    >
                        Edit Crop
                    </Link>

                </div>

            </div>


            {/* ==========================================
                MAIN CARD
            ========================================== */}

            <div className="form-card">


                {/* CROP HEADER */}

                <div className="farm-card-header mb-4">

                    <div className="farm-icon">
                        🌱
                    </div>

                    <div>

                        <h4>
                            {crop.crop_name}
                        </h4>

                        <span>
                            🚜{" "}
                            {crop.farm_name ||
                                `Farm #${crop.farm_id}`}
                        </span>

                    </div>

                </div>


                {/* ==========================================
                    BASIC INFORMATION
                ========================================== */}

                <h5 className="mb-3">
                    Basic Information
                </h5>


                <div className="farm-details">

                    <div>

                        <small>
                            Crop Name
                        </small>

                        <strong>
                            {crop.crop_name}
                        </strong>

                    </div>


                    <div>

                        <small>
                            Category ID
                        </small>

                        <strong>
                            {crop.category_id}
                        </strong>

                    </div>

                </div>


                <div className="farm-details">

                    <div>

                        <small>
                            Farm
                        </small>

                        <strong>
                            {crop.farm_name ||
                                `Farm #${crop.farm_id}`}
                        </strong>

                    </div>


                    <div>

                        <small>
                            Farm ID
                        </small>

                        <strong>
                            #{crop.farm_id}
                        </strong>

                    </div>

                </div>


                {/* ==========================================
                    SEED INFORMATION
                ========================================== */}

                <h5 className="mt-4 mb-3">
                    Seed Information
                </h5>


                <div className="farm-details">

                    <div>

                        <small>
                            Seed Type
                        </small>

                        <strong>
                            {crop.seed_type ||
                                "N/A"}
                        </strong>

                    </div>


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

                </div>


                {/* ==========================================
                    DATE INFORMATION
                ========================================== */}

                <h5 className="mt-4 mb-3">
                    Crop Schedule
                </h5>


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


                {/* ==========================================
                    STATUS
                ========================================== */}

                <h5 className="mt-4 mb-3">
                    Current Status
                </h5>


                <div className="farm-details">

                    <div>

                        <small>
                            Status
                        </small>

                        <strong>
                            {crop.crop_status ||
                                "N/A"}
                        </strong>

                    </div>


                    <div>

                        <small>
                            Crop ID
                        </small>

                        <strong>
                            #{crop.crop_id}
                        </strong>

                    </div>

                </div>


                {/* ==========================================
                    NOTES
                ========================================== */}

                <h5 className="mt-4 mb-3">
                    Notes
                </h5>


                <div>

                    <p className="farm-description">

                        {crop.notes ||
                            "No additional notes available."}

                    </p>

                </div>


                {/* ==========================================
                    FOOTER ACTIONS
                ========================================== */}

                <div className="form-actions mt-4">

                    <Link
                        to="/crops"
                        className="btn btn-outline-secondary"
                    >
                        ← Back to Crops
                    </Link>


                    <Link
                        to={`/crops/edit/${crop.crop_id}`}
                        className="btn btn-success"
                    >
                        Edit Crop
                    </Link>

                </div>

            </div>

        </div>

    );

};

export default CropDetails;