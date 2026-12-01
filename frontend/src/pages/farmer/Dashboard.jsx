import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "../../styles/dashboard.css";
import api from "../../services/api";

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH DASHBOARD DATA
    // ==========================================

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/reports");

            if (response.data.success) {
                setReport(response.data.data);
            } else {
                setError(
                    response.data.message ||
                    "Failed to load dashboard data"
                );
            }

        } catch (err) {
            console.error("Dashboard error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to load dashboard data"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // ==========================================
    // FORMAT CURRENCY
    // ==========================================

    const formatCurrency = (amount) => {
        return `NPR ${Number(amount || 0).toLocaleString()}`;
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="dashboard-loading">

                <div className="dashboard-spinner"></div>

                <p>
                    Loading your farm dashboard...
                </p>

            </div>
        );
    }

    // ==========================================
    // ERROR
    // ==========================================

    if (error) {
        return (
            <div className="dashboard-error">

                <div className="dashboard-error-icon">
                    ⚠️
                </div>

                <h3>
                    Unable to load dashboard
                </h3>

                <p>
                    {error}
                </p>

                <button
                    className="dashboard-retry-btn"
                    onClick={fetchDashboardData}
                >
                    Try Again
                </button>

            </div>
        );
    }

    // ==========================================
    // DASHBOARD
    // ==========================================

    return (
        <div className="dashboard">

            {/* =====================================
                HEADER
            ===================================== */}

            <div className="dashboard-header">

                <div>

                    <h2>
                        Good Morning, {user?.full_name || "Farmer"} 👋
                    </h2>

                    <p>
                        Here's what's happening on your farm today.
                    </p>

                </div>

                <button
                    className="btn btn-success dashboard-add-btn"
                    onClick={() => navigate("/farms/add")}
                >
                    + Add Record
                </button>

            </div>


            {/* =====================================
                STATISTICS
            ===================================== */}

            <div className="stats-grid">

                <div className="stat-card">

                    <div className="stat-icon">
                        🚜
                    </div>

                    <div>
                        <p>Total Farms</p>

                        <h3>
                            {report?.total_farms ?? 0}
                        </h3>
                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        🌱
                    </div>

                    <div>
                        <p>Total Crops</p>

                        <h3>
                            {report?.total_crops ?? 0}
                        </h3>
                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        🌾
                    </div>

                    <div>
                        <p>Total Harvests</p>

                        <h3>
                            {report?.total_harvest ?? 0}
                        </h3>
                    </div>

                </div>


                <div className="stat-card income-card">

                    <div className="stat-icon">
                        💰
                    </div>

                    <div>
                        <p>Total Income</p>

                        <h3>
                            {formatCurrency(report?.total_income)}
                        </h3>
                    </div>

                </div>


                <div className="stat-card expense-card">

                    <div className="stat-icon">
                        💸
                    </div>

                    <div>
                        <p>Total Expenses</p>

                        <h3>
                            {formatCurrency(report?.total_expense)}
                        </h3>
                    </div>

                </div>


                <div className="stat-card profit-card">

                    <div className="stat-icon">
                        📈
                    </div>

                    <div>
                        <p>Net Profit</p>

                        <h3>
                            {formatCurrency(report?.net_profit)}
                        </h3>
                    </div>

                </div>

            </div>


            {/* =====================================
                FARM OVERVIEW
            ===================================== */}

            <div className="dashboard-overview-grid">

                <div className="dashboard-card">

                    <div className="card-header">

                        <div>
                            <h5>
                                Farm Overview
                            </h5>

                            <p className="card-subtitle">
                                Your current farm management summary
                            </p>
                        </div>

                        <span className="card-header-icon">
                            🚜
                        </span>

                    </div>

                    <div className="overview-items">

                        <div className="overview-item">

                            <div className="overview-icon">
                                🚜
                            </div>

                            <div>
                                <span>
                                    Farms
                                </span>

                                <strong>
                                    {report?.total_farms ?? 0}
                                </strong>
                            </div>

                        </div>


                        <div className="overview-item">

                            <div className="overview-icon">
                                🌱
                            </div>

                            <div>
                                <span>
                                    Crops
                                </span>

                                <strong>
                                    {report?.total_crops ?? 0}
                                </strong>
                            </div>

                        </div>


                        <div className="overview-item">

                            <div className="overview-icon">
                                🌾
                            </div>

                            <div>
                                <span>
                                    Harvests
                                </span>

                                <strong>
                                    {report?.total_harvest ?? 0}
                                </strong>
                            </div>

                        </div>

                    </div>

                </div>


                {/* =================================
                    FINANCIAL SUMMARY
                ================================= */}

                <div className="dashboard-card">

                    <div className="card-header">

                        <div>
                            <h5>
                                Financial Summary
                            </h5>

                            <p className="card-subtitle">
                                Overall financial performance
                            </p>
                        </div>

                        <span className="card-header-icon">
                            📊
                        </span>

                    </div>

                    <div className="financial-summary">

                        <div className="financial-row">

                            <span>
                                Total Income
                            </span>

                            <strong className="income-text">
                                {formatCurrency(report?.total_income)}
                            </strong>

                        </div>


                        <div className="financial-row">

                            <span>
                                Total Expenses
                            </span>

                            <strong className="expense-text">
                                {formatCurrency(report?.total_expense)}
                            </strong>

                        </div>


                        <div className="financial-divider"></div>


                        <div className="financial-row profit-row">

                            <span>
                                Net Profit
                            </span>

                            <strong>
                                {formatCurrency(report?.net_profit)}
                            </strong>

                        </div>

                    </div>

                </div>

            </div>


            {/* =====================================
                RECENT ACTIVITIES + ALERTS
            ===================================== */}

            <div className="dashboard-grid">

                {/* Recent Activities */}

                <div className="dashboard-card">

                    <div className="card-header">

                        <div>
                            <h5>
                                Recent Activities
                            </h5>

                            <p className="card-subtitle">
                                Keep track of your farming activities
                            </p>
                        </div>

                        <button
                            className="text-button"
                            onClick={() => navigate("/activities")}
                        >
                            View All →
                        </button>

                    </div>

                    <div className="activity-empty">

                        <div className="activity-empty-icon">
                            🌾
                        </div>

                        <h4>
                            Manage your activities
                        </h4>

                        <p>
                            Record irrigation, fertilizer,
                            planting and other farming activities.
                        </p>

                        <button
                            className="outline-action-btn"
                            onClick={() => navigate("/activities/add")}
                        >
                            + Record Activity
                        </button>

                    </div>

                </div>


                {/* Alerts */}

                <div className="dashboard-card">

                    <div className="card-header">

                        <div>
                            <h5>
                                Alerts & Notifications
                            </h5>

                            <p className="card-subtitle">
                                Important farm updates
                            </p>
                        </div>

                        <span className="card-header-icon">
                            🔔
                        </span>

                    </div>


                    {/* Low Stock */}

                    {Number(report?.low_stock || 0) > 0 ? (

                        <div className="alert-item warning">

                            <div className="alert-icon">
                                ⚠️
                            </div>

                            <div>

                                <strong>
                                    Low Inventory
                                </strong>

                                <p>
                                    {report.low_stock} inventory item
                                    {Number(report.low_stock) !== 1 ? "s" : ""}
                                    {" "}below the minimum level.
                                </p>

                                <button
                                    onClick={() => navigate("/inventory")}
                                >
                                    Check Inventory →
                                </button>

                            </div>

                        </div>

                    ) : (

                        <div className="alert-item success">

                            <div className="alert-icon">
                                ✅
                            </div>

                            <div>

                                <strong>
                                    Inventory Looks Good
                                </strong>

                                <p>
                                    No inventory items are currently
                                    below the minimum level.
                                </p>

                            </div>

                        </div>

                    )}


                    {/* Inventory Summary */}

                    <div className="alert-item info">

                        <div className="alert-icon">
                            📦
                        </div>

                        <div>

                            <strong>
                                Inventory
                            </strong>

                            <p>
                                You currently have{" "}
                                {report?.total_inventory ?? 0}{" "}
                                inventory item
                                {Number(report?.total_inventory) !== 1
                                    ? "s"
                                    : ""}.
                            </p>

                            <button
                                onClick={() => navigate("/inventory")}
                            >
                                View Inventory →
                            </button>

                        </div>

                    </div>

                </div>

            </div>


            {/* =====================================
                QUICK ACTIONS
            ===================================== */}

            <div className="dashboard-card quick-actions">

                <div className="card-header">

                    <div>
                        <h5>
                            Quick Actions
                        </h5>

                        <p className="card-subtitle">
                            Quickly manage your farm
                        </p>
                    </div>

                </div>


                <div className="quick-action-grid">

                    <button
                        onClick={() => navigate("/farms/add")}
                    >
                        <span className="quick-action-icon">
                            🚜
                        </span>

                        <span>
                            Add Farm
                        </span>
                    </button>


                    <button
                        onClick={() => navigate("/crops/add")}
                    >
                        <span className="quick-action-icon">
                            🌱
                        </span>

                        <span>
                            Add Crop
                        </span>
                    </button>


                    <button
                        onClick={() => navigate("/activities/add")}
                    >
                        <span className="quick-action-icon">
                            🧑‍🌾
                        </span>

                        <span>
                            Record Activity
                        </span>
                    </button>


                    <button
                        onClick={() => navigate("/harvests/add")}
                    >
                        <span className="quick-action-icon">
                            🌾
                        </span>

                        <span>
                            Record Harvest
                        </span>
                    </button>


                    <button
                        onClick={() => navigate("/expenses/add")}
                    >
                        <span className="quick-action-icon">
                            💸
                        </span>

                        <span>
                            Add Expense
                        </span>
                    </button>


                    <button
                        onClick={() => navigate("/income/add")}
                    >
                        <span className="quick-action-icon">
                            💰
                        </span>

                        <span>
                            Add Income
                        </span>
                    </button>

                </div>

            </div>


            {/* =====================================
                REPORT LINK
            ===================================== */}

            <div className="dashboard-report-banner">

                <div>

                    <span className="report-banner-icon">
                        📑
                    </span>

                    <div>

                        <h4>
                            Need a detailed analysis?
                        </h4>

                        <p>
                            View your complete farm financial
                            and inventory report.
                        </p>

                    </div>

                </div>

                <button
                    onClick={() => navigate("/reports")}
                >
                    View Reports →
                </button>

            </div>

        </div>
    );
};

export default Dashboard;