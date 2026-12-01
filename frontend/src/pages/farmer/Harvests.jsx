import { useEffect, useState } from "react";
import "../../styles/harvest.css";
import { Link } from "react-router-dom";
import api from "../../services/api";

const Harvests = () => {

    const [harvests, setHarvests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH HARVESTS
    // ==========================================

    const fetchHarvests = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/harvests");

            if (response.data.success) {

                setHarvests(
                    response.data.harvests || []
                );

            } else {

                setError(
                    response.data.message ||
                    "Failed to load harvests"
                );

            }

        } catch (error) {

            console.error(
                "Fetch harvests error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to load harvests"
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchHarvests();

    }, []);


    // ==========================================
    // DELETE HARVEST
    // ==========================================

    const handleDelete = async (harvestId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this harvest?"
        );

        if (!confirmed) {
            return;
        }

        try {

            const response =
                await api.delete(
                    `/harvests/${harvestId}`
                );

            if (response.data.success) {

                setHarvests((previous) =>
                    previous.filter(
                        (harvest) =>
                            harvest.harvest_id !== harvestId
                    )
                );

            } else {

                alert(
                    response.data.message ||
                    "Failed to delete harvest"
                );

            }

        } catch (error) {

            console.error(
                "Delete harvest error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to delete harvest"
            );

        }

    };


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
                        Loading harvests...
                    </p>

                </div>

            </div>

        );

    }


    return (

        <div className="harvest-page">

            {/* ==================================
                PAGE HEADER
            =================================== */}

            <div className="harvest-page-header">

                <div className="harvest-title-area">

                    <div className="harvest-title-icon">
                        🌾
                    </div>

                    <div>

                        <h1>
                            Harvest Management
                        </h1>

                        <p>
                            Track and manage your harvested crops
                        </p>

                    </div>

                </div>


                <Link
                    to="/harvests/add"
                    className="harvest-add-button"
                >
                    + Add Harvest
                </Link>

            </div>


            {/* ==================================
                ERROR
            =================================== */}

            {error && (

                <div className="harvest-error">

                    <span>⚠️</span>

                    <span>
                        {error}
                    </span>

                </div>

            )}


            {/* ==================================
                SUMMARY CARDS
            =================================== */}

            <div className="harvest-summary-grid">

                <div className="harvest-summary-card">

                    <div className="summary-icon">
                        🌾
                    </div>

                    <div>

                        <span>
                            Total Harvests
                        </span>

                        <strong>
                            {harvests.length}
                        </strong>

                    </div>

                </div>


                <div className="harvest-summary-card">

                    <div className="summary-icon">
                        📦
                    </div>

                    <div>

                        <span>
                            Total Quantity
                        </span>

                        <strong>

                            {harvests.reduce(
                                (total, harvest) =>
                                    total +
                                    Number(
                                        harvest.quantity || 0
                                    ),
                                0
                            ).toLocaleString()}

                        </strong>

                    </div>

                </div>


                <div className="harvest-summary-card">

                    <div className="summary-icon">
                        💰
                    </div>

                    <div>

                        <span>
                            Total Revenue
                        </span>

                        <strong>

                            NPR{" "}

                            {harvests.reduce(
                                (total, harvest) =>
                                    total +
                                    Number(
                                        harvest.total_revenue || 0
                                    ),
                                0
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

            </div>


            {/* ==================================
                HARVEST TABLE
            =================================== */}

            <div className="harvest-table-card">

                <div className="harvest-table-header">

                    <div>

                        <h2>
                            Harvest Records
                        </h2>

                        <p>
                            All recorded harvests from your crops
                        </p>

                    </div>

                    <span className="record-count">
                        {harvests.length} Records
                    </span>

                </div>


                {harvests.length === 0 ? (

                    <div className="harvest-empty">

                        <div className="empty-icon">
                            🌱
                        </div>

                        <h3>
                            No Harvests Yet
                        </h3>

                        <p>
                            Start recording your harvests to
                            keep track of production and revenue.
                        </p>

                        <Link
                            to="/harvests/add"
                            className="harvest-empty-button"
                        >
                            + Add Your First Harvest
                        </Link>

                    </div>

                ) : (

                    <div className="harvest-table-wrapper">

                        <table className="harvest-table">

                            <thead>

                                <tr>

                                    <th>
                                        Crop
                                    </th>

                                    <th>
                                        Harvest Date
                                    </th>

                                    <th>
                                        Quantity
                                    </th>

                                    <th>
                                        Quality
                                    </th>

                                    <th>
                                        Selling Price
                                    </th>

                                    <th>
                                        Revenue
                                    </th>

                                    <th>
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {harvests.map(
                                    (harvest) => (

                                        <tr
                                            key={
                                                harvest.harvest_id
                                            }
                                        >

                                            {/* Crop */}

                                            <td>

                                                <div className="crop-cell">

                                                    <div className="crop-table-icon">
                                                        🌾
                                                    </div>

                                                    <div>

                                                        <strong>
                                                            {
                                                                harvest.crop_name ||
                                                                "Unknown Crop"
                                                            }
                                                        </strong>

                                                        {harvest.farm_name && (

                                                            <small>
                                                                {harvest.farm_name}
                                                            </small>

                                                        )}

                                                    </div>

                                                </div>

                                            </td>


                                            {/* Date */}

                                            <td>

                                                <span className="date-cell">

                                                    {harvest.harvest_date
                                                        ? new Date(
                                                            harvest.harvest_date
                                                        ).toLocaleDateString(
                                                            "en-GB"
                                                        )
                                                        : "—"}

                                                </span>

                                            </td>


                                            {/* Quantity */}

                                            <td>

                                                <strong>
                                                    {
                                                        harvest.quantity
                                                    }
                                                </strong>{" "}

                                                <span className="unit-text">
                                                    {
                                                        harvest.unit
                                                    }
                                                </span>

                                            </td>


                                            {/* Quality */}

                                            <td>

                                                {harvest.quality ? (

                                                    <span
                                                        className={
                                                            `quality-badge ${
                                                                harvest.quality
                                                                    .toLowerCase()
                                                                    .includes(
                                                                        "premium"
                                                                    )
                                                                    ? "premium"
                                                                    : ""
                                                            }`
                                                        }
                                                    >
                                                        {
                                                            harvest.quality
                                                        }
                                                    </span>

                                                ) : (

                                                    <span className="muted-text">
                                                        Not specified
                                                    </span>

                                                )}

                                            </td>


                                            {/* Selling Price */}

                                            <td>

                                                {harvest.selling_price
                                                    ? `NPR ${Number(
                                                        harvest.selling_price
                                                    ).toLocaleString()}`
                                                    : "—"}

                                            </td>


                                            {/* Revenue */}

                                            <td>

                                                <strong className="revenue-text">

                                                    NPR{" "}

                                                    {Number(
                                                        harvest.total_revenue || 0
                                                    ).toLocaleString(
                                                        "en-NP",
                                                        {
                                                            minimumFractionDigits: 2
                                                        }
                                                    )}

                                                </strong>

                                            </td>


                                            {/* Actions */}

                                            <td>

                                                <div className="harvest-actions">

                                                    <Link
                                                        to={`/harvests/${harvest.harvest_id}`}
                                                        className="action-button view-action"
                                                        title="View"
                                                    >
                                                        👁️
                                                    </Link>

                                                    <Link
                                                        to={`/harvests/edit/${harvest.harvest_id}`}
                                                        className="action-button edit-action"
                                                        title="Edit"
                                                    >
                                                        ✏️
                                                    </Link>

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(
                                                                harvest.harvest_id
                                                            )
                                                        }
                                                        className="action-button delete-action"
                                                        title="Delete"
                                                    >
                                                        🗑️
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>

    );

};

export default Harvests;