import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import "../../styles/inventory.css";

const Inventory = () => {
    const [inventory, setInventory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    // ==========================================
    // GET ALL INVENTORY
    // ==========================================

    const fetchInventory = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/inventory");

            if (response.data.success) {
                setInventory(response.data.data || []);
            } else {
                setError(
                    response.data.message ||
                    "Failed to load inventory"
                );
            }

        } catch (err) {
            console.error("Fetch inventory error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to load inventory"
            );

        } finally {
            setLoading(false);
        }
    };


    // ==========================================
    // DELETE INVENTORY
    // ==========================================

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this inventory item?"
        );

        if (!confirmed) return;

        try {

            const response = await api.delete(
                `/inventory/${id}`
            );

            if (response.data.success) {

                fetchInventory();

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
    // LOAD INVENTORY
    // ==========================================

    useEffect(() => {
        fetchInventory();
    }, []);


    // ==========================================
    // FILTER INVENTORY
    // ==========================================

    const filteredInventory = inventory.filter((item) => {

        const searchText = search.toLowerCase();

        return (
            item.item_name
                ?.toLowerCase()
                .includes(searchText) ||

            item.category
                ?.toLowerCase()
                .includes(searchText) ||

            item.unit
                ?.toLowerCase()
                .includes(searchText)
        );
    });


    // ==========================================
    // SUMMARY DATA
    // ==========================================

    const totalItems = inventory.length;

    const lowStockItems = inventory.filter((item) => {

        const current = Number(
            item.current_quantity || 0
        );

        const minimum = Number(
            item.minimum_quantity || 0
        );

        return current <= minimum;

    }).length;

    const inStockItems = totalItems - lowStockItems;


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="inventory-page">

                <div className="inventory-header">

                    <div className="inventory-header-left">

                        <h1>Inventory 📦</h1>

                        <p>
                            Manage your agricultural supplies,
                            equipment and stock
                        </p>

                    </div>

                </div>

                <div className="inventory-loading">
                    Loading inventory...
                </div>

            </div>
        );
    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (
            <div className="inventory-page">

                <div className="inventory-header">

                    <div className="inventory-header-left">

                        <h1>Inventory 📦</h1>

                        <p>
                            Manage your agricultural supplies,
                            equipment and stock
                        </p>

                    </div>

                    <div className="inventory-header-actions">

                        <Link
                            to="/inventory/add"
                            className="inventory-btn inventory-btn-primary"
                        >
                            + Add Inventory
                        </Link>

                    </div>

                </div>

                <div className="inventory-error">
                    {error}
                </div>

            </div>
        );
    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div className="inventory-page">

            {/* ==========================================
                PAGE HEADER
            ========================================== */}

            <div className="inventory-header">

                <div className="inventory-header-left">

                    <h1>
                        Inventory 📦
                    </h1>

                    <p>
                        Manage your agricultural supplies,
                        equipment and stock
                    </p>

                </div>

                <div className="inventory-header-actions">

                    <Link
                        to="/inventory/add"
                        className="inventory-btn inventory-btn-primary"
                    >
                        + Add Inventory
                    </Link>

                </div>

            </div>


            {/* ==========================================
                SUMMARY CARDS
            ========================================== */}

            <div className="inventory-summary">

                {/* TOTAL ITEMS */}

                <div className="inventory-summary-card">

                    <div className="inventory-summary-icon">
                        📦
                    </div>

                    <div className="inventory-summary-content">

                        <span className="inventory-summary-label">
                            Total Items
                        </span>

                        <span className="inventory-summary-value">
                            {totalItems}
                        </span>

                    </div>

                </div>


                {/* IN STOCK */}

                <div className="inventory-summary-card">

                    <div className="inventory-summary-icon">
                        ✅
                    </div>

                    <div className="inventory-summary-content">

                        <span className="inventory-summary-label">
                            In Stock
                        </span>

                        <span className="inventory-summary-value">
                            {inStockItems}
                        </span>

                    </div>

                </div>


                {/* LOW STOCK */}

                <div className="inventory-summary-card">

                    <div className="inventory-summary-icon">
                        ⚠️
                    </div>

                    <div className="inventory-summary-content">

                        <span className="inventory-summary-label">
                            Low Stock
                        </span>

                        <span className="inventory-summary-value">
                            {lowStockItems}
                        </span>

                    </div>

                </div>


                {/* CATEGORIES */}

                <div className="inventory-summary-card">

                    <div className="inventory-summary-icon">
                        🗂️
                    </div>

                    <div className="inventory-summary-content">

                        <span className="inventory-summary-label">
                            Categories
                        </span>

                        <span className="inventory-summary-value">

                            {
                                new Set(
                                    inventory.map(
                                        (item) => item.category
                                    )
                                ).size
                            }

                        </span>

                    </div>

                </div>

            </div>


            {/* ==========================================
                EMPTY STATE
            ========================================== */}

            {inventory.length === 0 ? (

                <div className="inventory-table-card">

                    <div className="inventory-empty">

                        <div className="inventory-empty-icon">
                            📦
                        </div>

                        <h3>
                            No Inventory Found
                        </h3>

                        <p>
                            You haven't added any inventory
                            items yet.
                        </p>

                        <Link
                            to="/inventory/add"
                            className="inventory-btn inventory-btn-primary"
                        >
                            + Add Your First Item
                        </Link>

                    </div>

                </div>

            ) : (

                /* ==========================================
                   INVENTORY TABLE
                ========================================== */

                <div className="inventory-table-card">

                    {/* TABLE HEADER */}

                    <div className="inventory-table-header">

                        <div className="inventory-table-title">

                            <h2>
                                Inventory Items
                            </h2>

                            <p>
                                {filteredInventory.length} item
                                {filteredInventory.length !== 1
                                    ? "s"
                                    : ""} found
                            </p>

                        </div>

                        <input
                            type="text"
                            className="inventory-search"
                            placeholder="Search inventory..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    {/* TABLE */}

                    <div className="inventory-table-wrapper">

                        <table className="inventory-table">

                            <thead>

                                <tr>

                                    <th>
                                        Item
                                    </th>

                                    <th>
                                        Category
                                    </th>

                                    <th>
                                        Quantity
                                    </th>

                                    <th>
                                        Unit
                                    </th>

                                    <th>
                                        Minimum
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredInventory.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            style={{
                                                textAlign: "center",
                                                padding: "40px"
                                            }}
                                        >
                                            No matching inventory items found.
                                        </td>

                                    </tr>

                                ) : (

                                    filteredInventory.map((item) => {

                                        const currentQuantity =
                                            Number(
                                                item.current_quantity || 0
                                            );

                                        const minimumQuantity =
                                            Number(
                                                item.minimum_quantity || 0
                                            );

                                        const isLowStock =
                                            currentQuantity <=
                                            minimumQuantity;


                                        return (

                                            <tr
                                                key={
                                                    item.inventory_id
                                                }
                                            >

                                                {/* ITEM */}

                                                <td>

                                                    <div className="inventory-item-name">

                                                        <div className="inventory-item-icon">
                                                            📦
                                                        </div>

                                                        <div className="inventory-item-info">

                                                            <span className="inventory-item-title">
                                                                {
                                                                    item.item_name
                                                                }
                                                            </span>

                                                            <span className="inventory-item-subtitle">
                                                                Inventory #
                                                                {
                                                                    item.inventory_id
                                                                }
                                                            </span>

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* CATEGORY */}

                                                <td>

                                                    <span className="inventory-category">
                                                        {
                                                            item.category
                                                        }
                                                    </span>

                                                </td>


                                                {/* QUANTITY */}

                                                <td>

                                                    <span className="inventory-quantity">
                                                        {
                                                            currentQuantity
                                                        }
                                                    </span>

                                                </td>


                                                {/* UNIT */}

                                                <td>

                                                    <span className="inventory-unit">
                                                        {
                                                            item.unit
                                                        }
                                                    </span>

                                                </td>


                                                {/* MINIMUM */}

                                                <td>

                                                    <span className="inventory-quantity">
                                                        {
                                                            minimumQuantity
                                                        }
                                                    </span>

                                                </td>


                                                {/* STATUS */}

                                                <td>

                                                    {isLowStock ? (

                                                        <span className="inventory-stock inventory-stock-low">
                                                            ⚠️ Low Stock
                                                        </span>

                                                    ) : (

                                                        <span className="inventory-stock inventory-stock-good">
                                                            ✓ In Stock
                                                        </span>

                                                    )}

                                                </td>


                                                {/* ACTIONS */}

                                                <td>

                                                    <div className="inventory-actions">

                                                        {/* VIEW */}

                                                        <Link
                                                            to={`/inventory/${item.inventory_id}`}
                                                            className="inventory-action inventory-action-view"
                                                            title="View"
                                                        >
                                                            👁️
                                                        </Link>


                                                        {/* EDIT */}

                                                        <Link
                                                            to={`/inventory/edit/${item.inventory_id}`}
                                                            className="inventory-action inventory-action-edit"
                                                            title="Edit"
                                                        >
                                                            ✏️
                                                        </Link>


                                                        {/* DELETE */}

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    item.inventory_id
                                                                )
                                                            }
                                                            className="inventory-action inventory-action-delete"
                                                            title="Delete"
                                                        >
                                                            🗑️
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        );

                                    })

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            )}

        </div>
    );
};

export default Inventory;