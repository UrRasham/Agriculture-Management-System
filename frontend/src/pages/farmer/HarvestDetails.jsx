import { useEffect, useState } from "react";
import "../../styles/harvest.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const HarvestDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [harvest, setHarvest] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH HARVEST
    // ==========================================

    useEffect(() => {

        const fetchHarvest = async () => {

            try {

                const response =
                    await api.get(`/harvests/${id}`);

                if (response.data.success) {

                    setHarvest(
                        response.data.harvest
                    );

                } else {

                    setError(
                        response.data.message ||
                        "Harvest not found"
                    );

                }

            } catch (error) {

                console.error(
                    "Fetch harvest error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Failed to load harvest"
                );

            } finally {

                setLoading(false);

            }

        };

        fetchHarvest();

    }, [id]);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="harvest-page">

                <div className="harvest-loading">

                    <div className="loading-spinner">
                        🌾
                    </div>

                    <p>
                        Loading harvest details...
                    </p>

                </div>

            </div>

        );

    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error || !harvest) {

        return (

            <div className="harvest-page">

                <div className="harvest-error">

                    ⚠️{" "}

                    {error ||
                        "Harvest record not found"}

                </div>

                <Link
                    to="/harvests"
                    className="harvest-back-button"
                >
                    ← Back to Harvests
                </Link>

            </div>

        );

    }


    return (

        <div className="harvest-page">

            {/* ==================================
                HEADER
            =================================== */}

            <div className="harvest-page-header">

                <div className="harvest-title-area">

                    <div className="harvest-title-icon">
                        🌾
                    </div>

                    <div>

                        <h1>
                            Harvest Details
                        </h1>

                        <p>
                            View complete information about this harvest
                        </p>

                    </div>

                </div>


                <div className="details-header-actions">

                    <Link
                        to={`/harvests/edit/${harvest.harvest_id}`}
                        className="details-edit-button"
                    >
                        ✏️ Edit Harvest
                    </Link>

                    <button
                        onClick={() =>
                            navigate("/harvests")
                        }
                        className="harvest-back-button"
                    >
                        ← Back
                    </button>

                </div>

            </div>


            {/* ==================================
                MAIN DETAILS CARD
            =================================== */}

            <div className="harvest-details-card">


                {/* ==================================
                    CROP HEADER
                =================================== */}

                <div className="details-crop-header">

                    <div className="details-crop-icon">
                        🌾
                    </div>

                    <div>

                        <h2>
                            {harvest.crop_name ||
                                "Unknown Crop"}
                        </h2>

                        <p>

                            {harvest.farm_name
                                ? `Farm: ${harvest.farm_name}`
                                : "Harvest Record"}

                        </p>

                    </div>

                </div>


                {/* ==================================
                    INFORMATION GRID
                =================================== */}

                <div className="details-section">

                    <h3>
                        Harvest Information
                    </h3>


                    <div className="details-grid">


                        <div className="detail-item">

                            <span>
                                Harvest Date
                            </span>

                            <strong>

                                {harvest.harvest_date
                                    ? new Date(
                                        harvest.harvest_date
                                    ).toLocaleDateString(
                                        "en-GB",
                                        {
                                            day: "2-digit",
                                            month: "long",
                                            year: "numeric"
                                        }
                                    )
                                    : "—"}

                            </strong>

                        </div>


                        <div className="detail-item">

                            <span>
                                Quantity
                            </span>

                            <strong>

                                {harvest.quantity}{" "}

                                {harvest.unit}

                            </strong>

                        </div>


                        <div className="detail-item">

                            <span>
                                Quality
                            </span>

                            <strong>

                                {harvest.quality ||
                                    "Not specified"}

                            </strong>

                        </div>


                        <div className="detail-item">

                            <span>
                                Selling Price
                            </span>

                            <strong>

                                {harvest.selling_price
                                    ? `NPR ${Number(
                                        harvest.selling_price
                                    ).toLocaleString()}`
                                    : "Not specified"}

                            </strong>

                        </div>


                    </div>

                </div>


                {/* ==================================
                    REVENUE
                =================================== */}

                <div className="details-revenue">

                    <div className="details-revenue-icon">
                        💰
                    </div>

                    <div>

                        <span>
                            Total Revenue
                        </span>

                        <strong>

                            NPR{" "}

                            {Number(
                                harvest.total_revenue || 0
                            ).toLocaleString(
                                "en-NP",
                                {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                }
                            )}

                        </strong>

                    </div>

                </div>


                {/* ==================================
                    NOTES
                =================================== */}

                <div className="details-section">

                    <h3>
                        Notes
                    </h3>

                    <div className="notes-box">

                        {harvest.notes ? (

                            <p>
                                {harvest.notes}
                            </p>

                        ) : (

                            <p className="muted-text">
                                No additional notes were added
                                for this harvest.
                            </p>

                        )}

                    </div>

                </div>


                {/* ==================================
                    RECORD INFORMATION
                =================================== */}

                <div className="details-meta">

                    <div>

                        <span>
                            Harvest ID
                        </span>

                        <strong>
                            #{harvest.harvest_id}
                        </strong>

                    </div>

                    {harvest.created_at && (

                        <div>

                            <span>
                                Created
                            </span>

                            <strong>

                                {new Date(
                                    harvest.created_at
                                ).toLocaleDateString(
                                    "en-GB"
                                )}

                            </strong>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

};

export default HarvestDetails;