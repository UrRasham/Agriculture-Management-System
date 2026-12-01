import { useEffect, useState } from "react";
import "../../styles/farm.css";
import { Link, useParams } from "react-router-dom";

import api from "../../services/api";

const FarmDetails = () => {
    const { id } = useParams();

    const [farm, setFarm] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH FARM
    // ==========================================

    useEffect(() => {
        let cancelled = false;

        const fetchFarm = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get(`/farms/${id}`);

                if (!cancelled) {
                    setFarm(response.data.farm);
                }

            } catch (error) {
                if (!cancelled) {
                    console.error(
                        "Fetch farm error:",
                        error
                    );

                    setError(
                        error.response?.data?.message ||
                        "Failed to load farm."
                    );
                }

            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchFarm();

        return () => {
            cancelled = true;
        };

    }, [id]);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="dashboard-card text-center">
                <p className="mb-0">
                    Loading farm details...
                </p>
            </div>
        );
    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {
        return (
            <div>
                <div className="alert alert-danger">
                    {error}
                </div>

                <Link
                    to="/farms"
                    className="btn btn-success"
                >
                    ← Back to Farms
                </Link>
            </div>
        );
    }


    // ==========================================
    // FARM NOT FOUND
    // ==========================================

    if (!farm) {
        return (
            <div className="empty-state">

                <div className="empty-icon">
                    🚜
                </div>

                <h4>
                    Farm Not Found
                </h4>

                <p>
                    The farm you are looking for does not exist
                    or does not belong to your account.
                </p>

                <Link
                    to="/farms"
                    className="btn btn-success"
                >
                    ← Back to Farms
                </Link>

            </div>
        );
    }


    // ==========================================
    // FARM DETAILS
    // ==========================================

    return (
        <div className="farm-details-page">

            {/* ======================================
                PAGE HEADER
            ====================================== */}

            <div className="page-header">

                <div>
                    <h2>
                        {farm.farm_name} 🚜
                    </h2>

                    <p>
                        Farm details and information
                    </p>
                </div>

                <Link
                    to="/farms"
                    className="btn btn-outline-secondary"
                >
                    ← Back to Farms
                </Link>

            </div>


            {/* ======================================
                DETAILS CARD
            ====================================== */}

            <div className="details-card">

                {/* FARM ICON */}

                <div className="details-icon">
                    🚜
                </div>


                {/* FARM NAME */}

                <h3>
                    {farm.farm_name}
                </h3>


                {/* LOCATION */}

                <p className="text-muted">
                    📍 {farm.location}
                </p>


                {/* ==================================
                    DETAILS GRID
                ================================== */}

                <div className="details-grid">


                    {/* FARM ID */}

                    <div className="detail-item">

                        <small>
                            Farm ID
                        </small>

                        <strong>
                            #{farm.farm_id}
                        </strong>

                    </div>


                    {/* FARM AREA */}

                    <div className="detail-item">

                        <small>
                            Farm Area
                        </small>

                        <strong>
                            {farm.area}
                        </strong>

                    </div>


                    {/* SOIL TYPE */}

                    <div className="detail-item">

                        <small>
                            Soil Type
                        </small>

                        <strong>
                            {farm.soil_type || "Not specified"}
                        </strong>

                    </div>


                    {/* FARMER ID */}

                    <div className="detail-item">

                        <small>
                            Farmer ID
                        </small>

                        <strong>
                            #{farm.user_id || "N/A"}
                        </strong>

                    </div>


                    {/* LOCATION */}

                    <div className="detail-item">

                        <small>
                            Location
                        </small>

                        <strong>
                            {farm.location}
                        </strong>

                    </div>


                    {/* CREATED DATE */}

                    <div className="detail-item">

                        <small>
                            Created
                        </small>

                        <strong>
                            {farm.created_at
                                ? new Date(
                                    farm.created_at
                                ).toLocaleDateString()
                                : "N/A"}
                        </strong>

                    </div>

                </div>


                {/* ==================================
                    DESCRIPTION
                ================================== */}

                <div className="description-section">

                    <h5>
                        Description
                    </h5>

                    <p>
                        {farm.description ||
                            "No description provided."}
                    </p>

                </div>


                {/* ==================================
                    ACTIONS
                ================================== */}

                <div className="farm-actions">

                    <Link
                        to={`/farms/edit/${farm.farm_id}`}
                        className="btn btn-success"
                    >
                        ✏️ Edit Farm
                    </Link>

                    <Link
                        to="/farms"
                        className="btn btn-outline-secondary"
                    >
                        ← Back to Farms
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default FarmDetails;