import { useEffect, useState } from "react";
import "../../styles/expense.css";
import { Link } from "react-router-dom";
import api from "../../services/api";

const Expenses = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH EXPENSES
    // ==========================================

    const fetchExpenses = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/expenses");

            if (response.data.success) {
                setExpenses(response.data.expenses || []);
            } else {
                setError(response.data.message || "Failed to load expenses");
            }

        } catch (err) {
            console.error("Error fetching expenses:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load expenses"
            );

        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchExpenses();
    }, []);


    // ==========================================
    // DELETE EXPENSE
    // ==========================================

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/expenses/${id}`);

            setExpenses((prev) =>
                prev.filter(
                    (expense) => expense.expense_id !== id
                )
            );

        } catch (err) {

            console.error("Delete expense error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to delete expense"
            );
        }
    };


    // ==========================================
    // CALCULATIONS
    // ==========================================

    const totalExpense = expenses.reduce(
        (total, expense) =>
            total + Number(expense.amount || 0),
        0
    );


    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const monthlyExpense = expenses
        .filter((expense) => {

            const date = new Date(expense.expense_date);

            return (
                date.getMonth() === currentMonth &&
                date.getFullYear() === currentYear
            );

        })
        .reduce(
            (total, expense) =>
                total + Number(expense.amount || 0),
            0
        );


    // ==========================================
    // FORMAT DATE
    // ==========================================

    const formatDate = (date) => {

        if (!date) return "-";

        const d = new Date(date);

        return d.toLocaleDateString("en-GB");
    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="expense-page">

                <div className="expense-loading">
                    <div className="loading-spinner"></div>
                    <p>Loading expenses...</p>
                </div>

            </div>
        );
    }


    return (

        <div className="expense-page">

            {/* =====================================
                PAGE HEADER
            ====================================== */}

            <div className="expense-header">

                <div>
                    <h1>
                        Expense Management 💰
                    </h1>

                    <p>
                        Track and manage your farm expenses
                    </p>
                </div>

                <Link
                    to="/expenses/add"
                    className="expense-add-button"
                >
                    + Add Expense
                </Link>

            </div>


            {/* =====================================
                ERROR
            ====================================== */}

            {error && (

                <div className="expense-error">
                    ⚠️ {error}
                </div>

            )}


            {/* =====================================
                SUMMARY CARDS
            ====================================== */}

            <div className="expense-summary">

                <div className="expense-summary-card">

                    <div className="expense-card-icon purple">
                        💰
                    </div>

                    <div>
                        <span>
                            Total Expenses
                        </span>

                        <strong>
                            NPR {totalExpense.toLocaleString()}
                        </strong>
                    </div>

                </div>


                <div className="expense-summary-card">

                    <div className="expense-card-icon blue">
                        📅
                    </div>

                    <div>
                        <span>
                            This Month
                        </span>

                        <strong>
                            NPR {monthlyExpense.toLocaleString()}
                        </strong>
                    </div>

                </div>


                <div className="expense-summary-card">

                    <div className="expense-card-icon green">
                        🧾
                    </div>

                    <div>
                        <span>
                            Transactions
                        </span>

                        <strong>
                            {expenses.length}
                        </strong>
                    </div>

                </div>

            </div>


            {/* =====================================
                EXPENSE TABLE
            ====================================== */}

            <div className="expense-table-card">

                <div className="expense-table-header">

                    <div>
                        <h2>
                            Expense Records
                        </h2>

                        <p>
                            View and manage your recorded expenses
                        </p>
                    </div>

                </div>


                {expenses.length === 0 ? (

                    <div className="expense-empty">

                        <div className="expense-empty-icon">
                            💸
                        </div>

                        <h3>
                            No expenses recorded
                        </h3>

                        <p>
                            Start recording your farm expenses.
                        </p>

                        <Link
                            to="/expenses/add"
                            className="expense-empty-button"
                        >
                            + Add Your First Expense
                        </Link>

                    </div>

                ) : (

                    <div className="expense-table-wrapper">

                        <table className="expense-table">

                            <thead>

                                <tr>
                                    <th>Category</th>
                                    <th>Farm</th>
                                    <th>Crop</th>
                                    <th>Description</th>
                                    <th>Date</th>
                                    <th>Amount</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {expenses.map((expense) => (

                                    <tr key={expense.expense_id}>

                                        <td>

                                            <span className="expense-category">
                                                {expense.category}
                                            </span>

                                        </td>

                                        <td>
                                            {expense.farm_name || "-"}
                                        </td>

                                        <td>
                                            {expense.crop_name || "General"}
                                        </td>

                                        <td className="expense-description">

                                            {expense.description
                                                ? expense.description
                                                : "-"
                                            }

                                        </td>

                                        <td>
                                            {formatDate(
                                                expense.expense_date
                                            )}
                                        </td>

                                        <td>

                                            <strong className="expense-amount">
                                                NPR{" "}
                                                {Number(
                                                    expense.amount
                                                ).toLocaleString()}
                                            </strong>

                                        </td>

                                        <td>

                                            <div className="expense-actions">

                                                <Link
                                                    to={`/expenses/${expense.expense_id}`}
                                                    className="expense-action view"
                                                    title="View"
                                                >
                                                    👁️
                                                </Link>

                                                <Link
                                                    to={`/expenses/edit/${expense.expense_id}`}
                                                    className="expense-action edit"
                                                    title="Edit"
                                                >
                                                    ✏️
                                                </Link>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            expense.expense_id
                                                        )
                                                    }
                                                    className="expense-action delete"
                                                    title="Delete"
                                                >
                                                    🗑️
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
};

export default Expenses;