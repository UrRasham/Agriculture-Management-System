import { useEffect, useState } from "react";
import "../../styles/income.css";
import { Link } from "react-router-dom";
import api from "../../services/api";

const Incomes = () => {

    const [incomes, setIncomes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH INCOMES
    // ==========================================

    const fetchIncomes = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/incomes");

            if (response.data.success) {
                setIncomes(response.data.data || []);
            } else {
                setError(
                    response.data.message || "Failed to load incomes"
                );
            }

        } catch (error) {

            console.error("Fetch incomes error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to load income records"
            );

        } finally {

            setLoading(false);

        }
    };


    // ==========================================
    // LOAD DATA
    // ==========================================

    useEffect(() => {
        fetchIncomes();
    }, []);


    // ==========================================
    // DELETE INCOME
    // ==========================================

    const handleDelete = async (id) => {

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

                setIncomes((previousIncomes) =>
                    previousIncomes.filter(
                        (income) => income.income_id !== id
                    )
                );

            } else {

                alert(
                    response.data.message ||
                    "Failed to delete income"
                );

            }

        } catch (error) {

            console.error("Delete income error:", error);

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

                <div className="page-header">
                    <div>
                        <h1>Income Management</h1>
                        <p>Manage your agricultural income records</p>
                    </div>
                </div>

                <div className="loading-state">
                    Loading income records...
                </div>

            </div>
        );
    }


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
                    <h1>Income Management</h1>

                    <p>
                        Track and manage your agricultural income
                    </p>
                </div>

                <Link
                    to="/income/add"
                    className="primary-button"
                >
                    + Add Income
                </Link>

            </div>


            {/* ==================================
                ERROR
            ================================== */}

            {error && (

                <div className="error-message">
                    {error}
                </div>

            )}


            {/* ==================================
                EMPTY STATE
            ================================== */}

            {!error && incomes.length === 0 && (

                <div className="empty-state">

                    <div className="empty-icon">
                        💰
                    </div>

                    <h2>No Income Records</h2>

                    <p>
                        You haven't added any income records yet.
                    </p>

                    <Link
                        to="/income/add"
                        className="primary-button"
                    >
                        + Add Your First Income
                    </Link>

                </div>

            )}


            {/* ==================================
                INCOME TABLE
            ================================== */}

            {incomes.length > 0 && (

                <div className="table-card">

                    <div className="table-header">

                        <div>
                            <h2>Income Records</h2>

                            <span>
                                {incomes.length} record
                                {incomes.length !== 1 ? "s" : ""}
                            </span>
                        </div>

                    </div>


                    <div className="table-wrapper">

                        <table className="data-table">

                            <thead>

                                <tr>
                                    <th>#</th>
                                    <th>Date</th>
                                    <th>Farm</th>
                                    <th>Crop</th>
                                    <th>Source</th>
                                    <th>Amount</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {incomes.map((income, index) => (

                                    <tr key={income.income_id}>

                                        <td>
                                            {index + 1}
                                        </td>

                                        <td>
                                            {income.income_date
                                                ? new Date(
                                                    income.income_date
                                                ).toLocaleDateString()
                                                : "-"
                                            }
                                        </td>

                                        <td>
                                            <strong>
                                                {income.farm_name || "-"}
                                            </strong>
                                        </td>

                                        <td>
                                            {income.crop_name || "General"}
                                        </td>

                                        <td>
                                            {income.source || "-"}
                                        </td>

                                        <td className="amount-cell">
                                            Rs.{" "}
                                            {Number(
                                                income.amount
                                            ).toLocaleString(
                                                "en-NP",
                                                {
                                                    minimumFractionDigits: 2
                                                }
                                            )}
                                        </td>

                                        <td>

                                            <div className="action-buttons">

                                                <Link
                                                    to={`/income/${income.income_id}`}
                                                    className="view-button"
                                                >
                                                    View
                                                </Link>

                                                <Link
                                                    to={`/income/edit/${income.income_id}`}
                                                    className="edit-button"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            income.income_id
                                                        )
                                                    }
                                                    className="delete-button"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Incomes;