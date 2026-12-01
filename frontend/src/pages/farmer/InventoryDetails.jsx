import { useEffect, useState } from "react";
import "../../styles/inventory.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const InventoryDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH INVENTORY DETAILS
    // ==========================================

    const fetchInventory = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(`/inventory/${id}`);

            if (response.data.success) {
                setItem(response.data.data);
            } else {
                setError(
                    response.data.message ||
                    "Failed to load inventory details"
                );
            }

        } catch (err) {
            console.error(
                "Fetch inventory details error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to load inventory details"
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // DELETE INVENTORY
    // ==========================================

    const handleDelete = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this inventory item?"
        );

        if (!confirmed) return;

        try {
            const response = await api.delete(
                `/inventory/${id}`
            );

            if (response.data.success) {
                navigate("/inventory");
            } else {
                alert(
                    response.data.message ||
                    "Failed to delete inventory"
                );
            }

        } catch (err) {
            console.error(
                "Delete inventory error:",
                err
            );

            alert(
                err.response?.data?.message ||
                "Failed to delete inventory"
            );
        }
    };

    // ==========================================
    // LOAD DATA
    // ==========================================

    useEffect(() => {
        fetchInventory();
    }, [id]);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="page-container">

                <div className="loading-state">
                    Loading inventory details...
                </div>

            </div>
        );
    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error || !item) {
        return (
            <div className="page-container">

                <div className="page-header">

                    <div>
                        <h1>Inventory 📦</h1>
                        <p>
                            View inventory information
                        </p>
                    </div>

                    <Link
                        to="/inventory"
                        className="back-link"
                    >
                        ← Back to Inventory
                    </Link>

                </div>

                <div className="error-message">
                    {error || "Inventory item not found"}
                </div>

            </div>
        );
    }


    // ==========================================
    // CALCULATIONS
    // ==========================================

    const currentQuantity =
        Number(item.current_quantity || 0);

    const minimumQuantity =
        Number(item.minimum_quantity || 0);

    const isLowStock =
        currentQuantity <= minimumQuantity;


    // ==========================================
    // DATE FORMATTER
    // ==========================================

    const formatDate = (date) => {

        if (!date) return "Not specified";

        const formattedDate =
            new Date(date).toLocaleDateString(
                "en-GB",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            );

        return formattedDate;
    };


    // ==========================================
    // PAGE
    // ==========================================

    return (
        <div className="page-container">

            {/* ==================================
                HEADER
            ================================== */}

            <div className="page-header">

                <div>

                    <h1>
                        {item.item_name} 📦
                    </h1>

                    <p>
                        Inventory item details
                    </p>

                </div>

                <Link
                    to="/inventory"
                    className="back-link"
                >
                    ← Back to Inventory
                </Link>

            </div>


            {/* ==================================
                MAIN CARD
            ================================== */}

            <div className="details-card">

                {/* ==============================
                    ITEM HEADER
                ============================== */}

                <div className="details-header">

                    <div>

                        <div className="details-icon">
                            📦
                        </div>

                    </div>

                    <div className="details-title">

                        <h2>
                            {item.item_name}
                        </h2>

                        <span className="category-badge">
                            {item.category}
                        </span>

                    </div>

                    <div className="details-status">

                        {isLowStock ? (

                            <span className="status-badge status-warning">
                                ⚠️ Low Stock
                            </span>

                        ) : (

                            <span className="status-badge status-success">
                                ✓ In Stock
                            </span>

                        )}

                    </div>

                </div>


                {/* ==============================
                    STOCK OVERVIEW
                ============================== */}

                <div className="details-section">

                    <h3>Stock Overview</h3>

                    <div className="details-grid">

                        <div className="detail-box">

                            <span className="detail-label">
                                Current Quantity
                            </span>

                            <strong className="detail-value">
                                {currentQuantity}{" "}
                                {item.unit}
                            </strong>

                        </div>


                        <div className="detail-box">

                            <span className="detail-label">
                                Minimum Quantity
                            </span>

                            <strong className="detail-value">
                                {minimumQuantity}{" "}
                                {item.unit}
                            </strong>

                        </div>


                        <div className="detail-box">

                            <span className="detail-label">
                                Category
                            </span>

                            <strong className="detail-value">
                                {item.category}
                            </strong>

                        </div>


                        <div className="detail-box">

                            <span className="detail-label">
                                Unit
                            </span>

                            <strong className="detail-value">
                                {item.unit}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* ==============================
                    DATE INFORMATION
                ============================== */}

                <div className="details-section">

                    <h3>Date Information</h3>

                    <div className="details-grid">

                        <div className="detail-box">

                            <span className="detail-label">
                                Purchase Date
                            </span>

                            <strong className="detail-value">
                                {formatDate(
                                    item.purchase_date
                                )}
                            </strong>

                        </div>


                        <div className="detail-box">

                            <span className="detail-label">
                                Expiry Date
                            </span>

                            <strong className="detail-value">
                                {formatDate(
                                    item.expiry_date
                                )}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* ==============================
                    DESCRIPTION
                ============================== */}

                <div className="details-section">

                    <h3>Description</h3>

                    <div className="description-box">

                        {item.description ? (
                            <p>
                                {item.description}
                            </p>
                        ) : (
                            <p className="muted-text">
                                No description provided.
                            </p>
                        )}

                    </div>

                </div>


                {/* ==============================
                    ACTIONS
                ============================== */}

                <div className="details-actions">

                    <Link
                        to={`/inventory/edit/${item.inventory_id}`}
                        className="btn btn-edit"
                    >
                        ✏️ Edit Inventory
                    </Link>

                    <button
                        type="button"
                        onClick={handleDelete}
                        className="btn btn-delete"
                    >
                        🗑️ Delete Inventory
                    </button>

                    <Link
                        to="/inventory"
                        className="btn btn-secondary"
                    >
                        Back to Inventory
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default InventoryDetails;