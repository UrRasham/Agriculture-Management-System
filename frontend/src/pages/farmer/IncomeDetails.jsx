import { useEffect, useState } from "react";
import "../../styles/income.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const IncomeDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [income, setIncome] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH INCOME
    // ==========================================

    const fetchIncome = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                `/incomes/${id}`
            );

            if (response.data.success) {

                setIncome(response.data.data);

            } else {

                setError(
                    response.data.message ||
                    "Income not found"
                );
            }

        } catch (error) {

            console.error(
                "Fetch income details error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load income details"
            );

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {
        fetchIncome();
    }, [id]);


    // ==========================================
    // DELETE INCOME
    // ==========================================

    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this income record?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await api.delete(
                `/incomes/${id}`
            );

            if (response.data.success) {

                navigate("/income");

            } else {

                alert(
                    response.data.message ||
                    "Failed to delete income"
                );
            }

        } catch (error) {

            console.error(
                "Delete income error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Unable to delete income"
            );
        }
    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="page-container">

                <div className="loading-state">
                    Loading income details...
                </div>

            </div>
        );
    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error || !income) {

        return (
            <div className="page-container">

                <div className="page-header">

                    <div>
                        <h1>Income Details</h1>
                        <p>Unable to find this income record</p>
                    </div>

                    <Link
                        to="/income"
                        className="secondary-button"
                    >
                        ← Back to Income
                    </Link>

                </div>

                <div className="error-message">
                    {error || "Income not found"}
                </div>

            </div>
        );
    }


    // ==========================================
    // FORMAT DATE
    // ==========================================

    const formattedDate = income.income_date
        ? new Date(
            income.income_date
        ).toLocaleDateString("en-NP", {
            year: "numeric",
            month: "long",
            day: "numeric"
        })
        : "-";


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

                    <h1>Income Details</h1>

                    <p>
                        View complete information about this
                        income record
                    </p>

                </div>

                <div className="header-actions">

                    <Link
                        to="/income"
                        className="secondary-button"
                    >
                        ← Back
                    </Link>

                    <Link
                        to={`/income/edit/${income.income_id}`}
                        className="edit-button"
                    >
                        ✏️ Edit
                    </Link>

                </div>

            </div>


            {/* ==================================
                INCOME CARD
            ================================== */}

            <div className="details-card">

                {/* ==================================
                    AMOUNT HEADER
                ================================== */}

                <div className="details-main">

                    <div className="details-icon">
                        💰
                    </div>

                    <div>

                        <span className="details-label">
                            Total Income
                        </span>

                        <h2 className="income-amount">
                            Rs.{" "}
                            {Number(
                                income.amount
                            ).toLocaleString(
                                "en-NP",
                                {
                                    minimumFractionDigits: 2
                                }
                            )}
                        </h2>

                    </div>

                </div>


                {/* ==================================
                    DETAILS GRID
                ================================== */}

                <div className="details-grid">

                    {/* Farm */}

                    <div className="detail-item">

                        <span className="detail-label">
                            🚜 Farm
                        </span>

                        <strong>
                            {income.farm_name || "-"}
                        </strong>

                    </div>


                    {/* Crop */}

                    <div className="detail-item">

                        <span className="detail-label">
                            🌱 Crop
                        </span>

                        <strong>
                            {income.crop_name ||
                                "General Income"}
                        </strong>

                    </div>


                    {/* Source */}

                    <div className="detail-item">

                        <span className="detail-label">
                            💼 Income Source
                        </span>

                        <strong>
                            {income.source || "-"}
                        </strong>

                    </div>


                    {/* Date */}

                    <div className="detail-item">

                        <span className="detail-label">
                            📅 Income Date
                        </span>

                        <strong>
                            {formattedDate}
                        </strong>

                    </div>

                </div>


                {/* ==================================
                    DESCRIPTION
                ================================== */}

                <div className="details-section">

                    <h3>Description</h3>

                    <p>
                        {income.description ||
                            "No description provided."}
                    </p>

                </div>


                {/* ==================================
                    RECORD INFORMATION
                ================================== */}

                <div className="details-section">

                    <h3>Record Information</h3>

                    <div className="record-info">

                        <div>
                            <span>
                                Income ID
                            </span>

                            <strong>
                                #{income.income_id}
                            </strong>
                        </div>

                        <div>
                            <span>
                                Created At
                            </span>

                            <strong>
                                {income.created_at
                                    ? new Date(
                                        income.created_at
                                    ).toLocaleString()
                                    : "-"
                                }
                            </strong>
                        </div>

                    </div>

                </div>


                {/* ==================================
                    ACTIONS
                ================================== */}

                <div className="details-actions">

                    <Link
                        to="/income"
                        className="secondary-button"
                    >
                        ← Back to Income
                    </Link>

                    <Link
                        to={`/income/edit/${income.income_id}`}
                        className="edit-button"
                    >
                        ✏️ Edit Income
                    </Link>

                    <button
                        onClick={handleDelete}
                        className="delete-button"
                    >
                        🗑️ Delete Income
                    </button>

                </div>

            </div>

        </div>
    );
};

export default IncomeDetails;