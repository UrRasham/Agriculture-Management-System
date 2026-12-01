import { useEffect, useState } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import api from "../../services/api";
import "../../styles/reports.css";

const Reports = () => {

    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH REPORT
    // ==========================================

    const fetchReport = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/reports");

            if (response.data.success) {

                setReport(response.data.data);

            } else {

                setError(
                    response.data.message ||
                    "Failed to load report"
                );
            }

        } catch (err) {

            console.error(
                "Fetch report error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to load report"
            );

        } finally {

            setLoading(false);

        }
    };


    // ==========================================
    // LOAD REPORT
    // ==========================================

    useEffect(() => {

        fetchReport();

    }, []);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="reports-page">

                <div className="reports-header">

                    <div>

                        <h1>
                            Reports 📊
                        </h1>

                        <p>
                            View an overview of your
                            agricultural activities
                        </p>

                    </div>

                </div>

                <div className="reports-loading">

                    <div className="reports-spinner">
                        ⏳
                    </div>

                    <p>
                        Loading reports...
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

            <div className="reports-page">

                <div className="reports-header">

                    <div>

                        <h1>
                            Reports 📊
                        </h1>

                        <p>
                            View an overview of your
                            agricultural activities
                        </p>

                    </div>

                </div>

                <div className="reports-error">

                    <div className="reports-error-icon">
                        ⚠️
                    </div>

                    <h3>
                        Unable to load report
                    </h3>

                    <p>
                        {error}
                    </p>

                    <button
                        className="reports-retry-btn"
                        onClick={fetchReport}
                    >
                        🔄 Try Again
                    </button>

                </div>

            </div>

        );
    }


    // ==========================================
    // CHART DATA
    // ==========================================

    const financialData = [

        {
            name: "Income",
            amount: Number(
                report?.total_income || 0
            ),
        },

        {
            name: "Expenses",
            amount: Number(
                report?.total_expense || 0
            ),
        },

    ];


    const farmData = [

        {
            name: "Farms",
            value: Number(
                report?.total_farms || 0
            ),
        },

        {
            name: "Crops",
            value: Number(
                report?.total_crops || 0
            ),
        },

        {
            name: "Harvest",
            value: Number(
                report?.total_harvest || 0
            ),
        },

    ];


    const inventoryData = [

        {
            name: "Available",
            value: Math.max(
                Number(report?.total_inventory || 0) -
                Number(report?.low_stock || 0),
                0
            ),
        },

        {
            name: "Low Stock",
            value: Number(
                report?.low_stock || 0
            ),
        },

    ];


    // ==========================================
    // FORMAT CURRENCY
    // ==========================================

    const formatCurrency = (value) => {

        return `Rs. ${Number(
            value || 0
        ).toLocaleString()}`;

    };


    return (

        <div className="reports-page">


            {/* ======================================
                PAGE HEADER
            ====================================== */}

            <div className="reports-header">

                <div>

                    <h1>
                        Reports 📊
                    </h1>

                    <p>
                        Overview of your agricultural
                        management data
                    </p>

                </div>

                <button
                    className="reports-refresh-btn"
                    onClick={fetchReport}
                >
                    🔄 Refresh
                </button>

            </div>


            {/* ======================================
                FARM OVERVIEW
            ====================================== */}

            <section className="reports-section">

                <div className="reports-section-title">

                    <h2>
                        Farm Overview
                    </h2>

                    <p>
                        Summary of your farming activities
                    </p>

                </div>


                <div className="reports-card-grid">


                    {/* TOTAL FARMS */}

                    <div className="report-card">

                        <div className="report-card-icon">
                            🚜
                        </div>

                        <div className="report-card-content">

                            <span>
                                Total Farms
                            </span>

                            <strong>
                                {report?.total_farms ?? 0}
                            </strong>

                        </div>

                    </div>


                    {/* TOTAL CROPS */}

                    <div className="report-card">

                        <div className="report-card-icon">
                            🌱
                        </div>

                        <div className="report-card-content">

                            <span>
                                Total Crops
                            </span>

                            <strong>
                                {report?.total_crops ?? 0}
                            </strong>

                        </div>

                    </div>


                    {/* TOTAL HARVEST */}

                    <div className="report-card">

                        <div className="report-card-icon">
                            🌾
                        </div>

                        <div className="report-card-content">

                            <span>
                                Total Harvest
                            </span>

                            <strong>
                                {report?.total_harvest ?? 0}
                            </strong>

                        </div>

                    </div>


                    {/* INVENTORY */}

                    <div className="report-card">

                        <div className="report-card-icon">
                            📦
                        </div>

                        <div className="report-card-content">

                            <span>
                                Inventory Items
                            </span>

                            <strong>
                                {report?.total_inventory ?? 0}
                            </strong>

                        </div>

                    </div>

                </div>

            </section>


            {/* ======================================
                FINANCIAL SUMMARY
            ====================================== */}

            <section className="reports-section">

                <div className="reports-section-title">

                    <h2>
                        Financial Summary
                    </h2>

                    <p>
                        Overview of your income,
                        expenses and profit
                    </p>

                </div>


                <div className="reports-financial-grid">


                    {/* INCOME */}

                    <div className="financial-card">

                        <div className="financial-card-top">

                            <span className="financial-icon">
                                💰
                            </span>

                            <span className="financial-label">
                                Total Income
                            </span>

                        </div>

                        <strong className="financial-income">

                            {formatCurrency(
                                report?.total_income
                            )}

                        </strong>

                    </div>


                    {/* EXPENSE */}

                    <div className="financial-card">

                        <div className="financial-card-top">

                            <span className="financial-icon">
                                💸
                            </span>

                            <span className="financial-label">
                                Total Expenses
                            </span>

                        </div>

                        <strong className="financial-expense">

                            {formatCurrency(
                                report?.total_expense
                            )}

                        </strong>

                    </div>


                    {/* PROFIT */}

                    <div className="financial-card">

                        <div className="financial-card-top">

                            <span className="financial-icon">
                                📈
                            </span>

                            <span className="financial-label">
                                Net Profit
                            </span>

                        </div>

                        <strong
                            className={
                                Number(
                                    report?.net_profit || 0
                                ) >= 0
                                    ? "financial-profit"
                                    : "financial-loss"
                            }
                        >

                            {formatCurrency(
                                report?.net_profit
                            )}

                        </strong>

                    </div>

                </div>

            </section>


            {/* ======================================
                CHARTS
            ====================================== */}

            <section className="reports-charts-section">


                {/* ==================================
                    INCOME VS EXPENSE
                ================================== */}

                <div className="report-chart-card">

                    <div className="chart-card-header">

                        <div>

                            <h2>
                                Income vs Expenses
                            </h2>

                            <p>
                                Financial comparison
                            </p>

                        </div>

                        <span className="chart-header-icon">
                            💰
                        </span>

                    </div>


                    <div className="chart-container">

                        <ResponsiveContainer
                            width="100%"
                            height={300}
                        >

                            <BarChart
                                data={financialData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: 10,
                                    bottom: 10,
                                }}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                />

                                <XAxis
                                    dataKey="name"
                                />

                                <YAxis />

                                <Tooltip
                                    formatter={(value) =>
                                        formatCurrency(value)
                                    }
                                />

                                <Legend />

                                <Bar
                                    dataKey="amount"
                                    name="Amount"
                                    fill="#16a34a"
                                    radius={[
                                        6,
                                        6,
                                        0,
                                        0
                                    ]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </div>


                {/* ==================================
                    FARM STATISTICS
                ================================== */}

                <div className="report-chart-card">

                    <div className="chart-card-header">

                        <div>

                            <h2>
                                Farm Statistics
                            </h2>

                            <p>
                                Overview of farms,
                                crops and harvest
                            </p>

                        </div>

                        <span className="chart-header-icon">
                            🌾
                        </span>

                    </div>


                    <div className="chart-container">

                        <ResponsiveContainer
                            width="100%"
                            height={300}
                        >

                            <BarChart
                                data={farmData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: 10,
                                    bottom: 10,
                                }}
                            >

                                <CartesianGrid
                                    strokeDasharray="3 3"
                                />

                                <XAxis
                                    dataKey="name"
                                />

                                <YAxis />

                                <Tooltip />

                                <Bar
                                    dataKey="value"
                                    name="Count"
                                    fill="#2563eb"
                                    radius={[
                                        6,
                                        6,
                                        0,
                                        0
                                    ]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                </div>


                {/* ==================================
                    INVENTORY CHART
                ================================== */}

                <div className="report-chart-card">

                    <div className="chart-card-header">

                        <div>

                            <h2>
                                Inventory Status
                            </h2>

                            <p>
                                Current inventory condition
                            </p>

                        </div>

                        <span className="chart-header-icon">
                            📦
                        </span>

                    </div>


                    <div className="inventory-chart-wrapper">

                        <ResponsiveContainer
                            width="100%"
                            height={280}
                        >

                            <PieChart>

                                <Pie
                                    data={inventoryData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={95}
                                    innerRadius={55}
                                    paddingAngle={4}
                                    label
                                >

                                    <Cell fill="#16a34a" />

                                    <Cell fill="#f59e0b" />

                                </Pie>

                                <Tooltip />

                                <Legend />

                            </PieChart>

                        </ResponsiveContainer>


                        <div className="inventory-chart-center">

                            <strong>
                                {report?.total_inventory ?? 0}
                            </strong>

                            <span>
                                Total Items
                            </span>

                        </div>

                    </div>

                </div>


                {/* ==================================
                    PROFIT SUMMARY
                ================================== */}

                <div className="report-chart-card profit-summary-card">

                    <div className="chart-card-header">

                        <div>

                            <h2>
                                Profit Summary
                            </h2>

                            <p>
                                Your overall financial result
                            </p>

                        </div>

                        <span className="chart-header-icon">
                            📈
                        </span>

                    </div>


                    <div className="profit-summary-content">

                        <div className="profit-summary-value">

                            <span>
                                Net Result
                            </span>

                            <strong
                                className={
                                    Number(
                                        report?.net_profit || 0
                                    ) >= 0
                                        ? "financial-profit"
                                        : "financial-loss"
                                }
                            >

                                {formatCurrency(
                                    report?.net_profit
                                )}

                            </strong>

                        </div>


                        <div className="profit-summary-details">

                            <div>

                                <span>
                                    Income
                                </span>

                                <strong>
                                    {formatCurrency(
                                        report?.total_income
                                    )}
                                </strong>

                            </div>

                            <div>

                                <span>
                                    Expenses
                                </span>

                                <strong>
                                    {formatCurrency(
                                        report?.total_expense
                                    )}
                                </strong>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ======================================
                INVENTORY ALERT
            ====================================== */}

            <section className="reports-section">

                <div className="reports-section-title">

                    <h2>
                        Inventory Alert
                    </h2>

                    <p>
                        Check items that may need attention
                    </p>

                </div>


                <div className="inventory-report-card">

                    <div className="inventory-report-icon">
                        ⚠️
                    </div>

                    <div className="inventory-report-content">

                        <span>
                            Low Stock Items
                        </span>

                        <strong>
                            {report?.low_stock ?? 0}
                        </strong>

                        <p>

                            {Number(
                                report?.low_stock || 0
                            ) > 0

                                ? "Some inventory items need attention."

                                : "Your inventory is currently at a healthy level."

                            }

                        </p>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default Reports;