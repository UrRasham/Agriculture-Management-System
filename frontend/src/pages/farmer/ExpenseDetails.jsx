import { useEffect, useState } from "react";
import "../../styles/expense.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const ExpenseDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [expense, setExpense] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH EXPENSE
    // ==========================================

    useEffect(() => {

        const fetchExpense = async () => {

            try {

                const response =
                    await api.get(`/expenses/${id}`);

                if (response.data.success) {

                    setExpense(
                        response.data.expense
                    );

                } else {

                    setError(
                        response.data.message
                    );

                }

            } catch (err) {

                console.error(
                    "Error fetching expense:",
                    err
                );

                setError(
                    err.response?.data?.message ||
                    "Failed to load expense"
                );

            } finally {

                setLoading(false);

            }

        };

        fetchExpense();

    }, [id]);


    // ==========================================
    // DELETE
    // ==========================================

    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(
                `/expenses/${id}`
            );

            navigate("/expenses");

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Failed to delete expense"
            );

        }

    };


    // ==========================================
    // DATE
    // ==========================================

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date)
            .toLocaleDateString("en-GB");

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="expense-loading">

                <div className="loading-spinner"></div>

                <p>
                    Loading expense...
                </p>

            </div>

        );

    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error || !expense) {

        return (

            <div className="expense-detail-page">

                <div className="expense-detail-error">

                    <div>
                        ⚠️
                    </div>

                    <h2>
                        Expense Not Found
                    </h2>

                    <p>
                        {error ||
                            "The requested expense could not be found."
                        }
                    </p>

                    <Link
                        to="/expenses"
                        className="expense-back-button"
                    >
                        ← Back to Expenses
                    </Link>

                </div>

            </div>

        );

    }


    return (

        <div className="expense-detail-page">

            {/* =====================================
                HEADER
            ====================================== */}

            <div className="expense-detail-header">

                <div>

                    <Link
                        to="/expenses"
                        className="expense-back-link"
                    >
                        ← Back to Expenses
                    </Link>

                    <h1>
                        Expense Details 💰
                    </h1>

                    <p>
                        View complete information about
                        this expense
                    </p>

                </div>


                <div className="expense-detail-actions">

                    <Link
                        to={`/expenses/edit/${expense.expense_id}`}
                        className="expense-edit-button"
                    >
                        ✏️ Edit
                    </Link>

                    <button
                        onClick={handleDelete}
                        className="expense-delete-button"
                    >
                        🗑️ Delete
                    </button>

                </div>

            </div>


            {/* =====================================
                MAIN CARD
            ====================================== */}

            <div className="expense-detail-card">

                <div className="expense-detail-top">

                    <div className="expense-detail-icon">
                        💰
                    </div>

                    <div>

                        <span className="expense-detail-label">
                            Expense Category
                        </span>

                        <h2>
                            {expense.category}
                        </h2>

                    </div>

                </div>


                {/* AMOUNT */}

                <div className="expense-detail-amount">

                    <span>
                        Amount
                    </span>

                    <strong>
                        NPR{" "}
                        {Number(
                            expense.amount
                        ).toLocaleString()}
                    </strong>

                </div>


                {/* INFORMATION */}

                <div className="expense-info-grid">

                    <div className="expense-info-item">

                        <span>
                            🏡 Farm
                        </span>

                        <strong>
                            {expense.farm_name || "-"}
                        </strong>

                    </div>


                    <div className="expense-info-item">

                        <span>
                            🌱 Crop
                        </span>

                        <strong>
                            {expense.crop_name ||
                                "General Farm Expense"
                            }
                        </strong>

                    </div>


                    <div className="expense-info-item">

                        <span>
                            📅 Expense Date
                        </span>

                        <strong>
                            {formatDate(
                                expense.expense_date
                            )}
                        </strong>

                    </div>


                    <div className="expense-info-item">

                        <span>
                            🆔 Expense ID
                        </span>

                        <strong>
                            #{expense.expense_id}
                        </strong>

                    </div>

                </div>


                {/* DESCRIPTION */}

                <div className="expense-description-box">

                    <h3>
                        📝 Description
                    </h3>

                    <p>
                        {expense.description ||
                            "No description was provided."
                        }
                    </p>

                </div>


                {/* CREATED */}

                <div className="expense-created">

                    Created on{" "}
                    {formatDate(
                        expense.created_at
                    )}

                </div>

            </div>

        </div>
    );
};

export default ExpenseDetails;