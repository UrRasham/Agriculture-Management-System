import { useEffect, useState } from "react";
import "../../styles/inventory.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const InventoryForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        item_name: "",
        category: "",
        current_quantity: "",
        unit: "",
        minimum_quantity: "",
        purchase_date: "",
        expiry_date: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditMode);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH INVENTORY FOR EDIT
    // ==========================================

    useEffect(() => {
        if (!isEditMode) return;

        const fetchInventory = async () => {
            try {
                setFetching(true);
                setError("");

                const response = await api.get(`/inventory/${id}`);

                if (response.data.success) {
                    const item = response.data.data;

                    setFormData({
                        item_name: item.item_name || "",
                        category: item.category || "",
                        current_quantity:
                            item.current_quantity ?? "",
                        unit: item.unit || "",
                        minimum_quantity:
                            item.minimum_quantity ?? "",
                        purchase_date:
                            item.purchase_date
                                ? item.purchase_date.substring(0, 10)
                                : "",
                        expiry_date:
                            item.expiry_date
                                ? item.expiry_date.substring(0, 10)
                                : "",
                        description: item.description || ""
                    });
                } else {
                    setError(
                        response.data.message ||
                        "Failed to load inventory"
                    );
                }

            } catch (err) {
                console.error(
                    "Fetch inventory error:",
                    err
                );

                setError(
                    err.response?.data?.message ||
                    "Failed to load inventory"
                );
            } finally {
                setFetching(false);
            }
        };

        fetchInventory();

    }, [id, isEditMode]);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };


    // ==========================================
    // SUBMIT FORM
    // ==========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const data = {
                item_name: formData.item_name.trim(),
                category: formData.category,
                current_quantity:
                    Number(formData.current_quantity),
                unit: formData.unit,
                minimum_quantity:
                    formData.minimum_quantity === ""
                        ? 0
                        : Number(formData.minimum_quantity),
                purchase_date:
                    formData.purchase_date || null,
                expiry_date:
                    formData.expiry_date || null,
                description:
                    formData.description.trim() || null
            };

            let response;

            if (isEditMode) {

                response = await api.put(
                    `/inventory/${id}`,
                    data
                );

            } else {

                response = await api.post(
                    "/inventory",
                    data
                );

            }

            if (response.data.success) {

                navigate("/inventory");

            } else {

                setError(
                    response.data.message ||
                    "Failed to save inventory"
                );

            }

        } catch (err) {

            console.error(
                "Save inventory error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to save inventory"
            );

        } finally {

            setLoading(false);

        }
    };


    // ==========================================
    // LOADING EDIT DATA
    // ==========================================

    if (fetching) {
        return (
            <div className="page-container">

                <div className="loading-state">
                    Loading inventory...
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

                    <h1>
                        {isEditMode
                            ? "Edit Inventory"
                            : "Add Inventory"}{" "}
                        📦
                    </h1>

                    <p>
                        {isEditMode
                            ? "Update your inventory information"
                            : "Add a new item to your agricultural inventory"}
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
                ERROR
            ================================== */}

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}


            {/* ==================================
                FORM CARD
            ================================== */}

            <div className="form-card">

                <form onSubmit={handleSubmit}>

                    {/* ==============================
                        ITEM INFORMATION
                    ============================== */}

                    <div className="form-section">

                        <h2>Item Information</h2>

                        <p className="section-description">
                            Enter the basic information about
                            your inventory item.
                        </p>


                        {/* ITEM NAME */}

                        <div className="form-group">

                            <label htmlFor="item_name">
                                Item Name <span>*</span>
                            </label>

                            <input
                                id="item_name"
                                type="text"
                                name="item_name"
                                value={formData.item_name}
                                onChange={handleChange}
                                placeholder="e.g. Fertilizer"
                                required
                            />

                        </div>


                        {/* CATEGORY */}

                        <div className="form-group">

                            <label htmlFor="category">
                                Category <span>*</span>
                            </label>

                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Category
                                </option>

                                <option value="Fertilizer">
                                    Fertilizer
                                </option>

                                <option value="Seed">
                                    Seed
                                </option>

                                <option value="Pesticide">
                                    Pesticide
                                </option>

                                <option value="Equipment">
                                    Equipment
                                </option>

                                <option value="Tools">
                                    Tools
                                </option>

                                <option value="Feed">
                                    Animal Feed
                                </option>

                                <option value="Medicine">
                                    Medicine
                                </option>

                                <option value="Other">
                                    Other
                                </option>

                            </select>

                        </div>

                    </div>


                    {/* ==============================
                        STOCK INFORMATION
                    ============================== */}

                    <div className="form-section">

                        <h2>Stock Information</h2>

                        <p className="section-description">
                            Enter the current quantity and
                            minimum stock level.
                        </p>


                        <div className="form-row">

                            {/* CURRENT QUANTITY */}

                            <div className="form-group">

                                <label htmlFor="current_quantity">
                                    Current Quantity <span>*</span>
                                </label>

                                <input
                                    id="current_quantity"
                                    type="number"
                                    name="current_quantity"
                                    value={
                                        formData.current_quantity
                                    }
                                    onChange={handleChange}
                                    placeholder="e.g. 50"
                                    min="0"
                                    step="0.01"
                                    required
                                />

                            </div>


                            {/* UNIT */}

                            <div className="form-group">

                                <label htmlFor="unit">
                                    Unit <span>*</span>
                                </label>

                                <select
                                    id="unit"
                                    name="unit"
                                    value={formData.unit}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">
                                        Select Unit
                                    </option>

                                    <option value="kg">
                                        Kilogram (kg)
                                    </option>

                                    <option value="gram">
                                        Gram (g)
                                    </option>

                                    <option value="liter">
                                        Liter (L)
                                    </option>

                                    <option value="ml">
                                        Milliliter (ml)
                                    </option>

                                    <option value="piece">
                                        Piece
                                    </option>

                                    <option value="bag">
                                        Bag
                                    </option>

                                    <option value="packet">
                                        Packet
                                    </option>

                                    <option value="bottle">
                                        Bottle
                                    </option>

                                    <option value="box">
                                        Box
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* MINIMUM QUANTITY */}

                        <div className="form-group">

                            <label htmlFor="minimum_quantity">
                                Minimum Quantity
                            </label>

                            <input
                                id="minimum_quantity"
                                type="number"
                                name="minimum_quantity"
                                value={
                                    formData.minimum_quantity
                                }
                                onChange={handleChange}
                                placeholder="e.g. 10"
                                min="0"
                                step="0.01"
                            />

                            <small>
                                You will see a low-stock warning
                                when your quantity reaches this level.
                            </small>

                        </div>

                    </div>


                    {/* ==============================
                        DATE INFORMATION
                    ============================== */}

                    <div className="form-section">

                        <h2>Date Information</h2>

                        <p className="section-description">
                            Add purchase and expiry dates if
                            applicable.
                        </p>


                        <div className="form-row">

                            {/* PURCHASE DATE */}

                            <div className="form-group">

                                <label htmlFor="purchase_date">
                                    Purchase Date
                                </label>

                                <input
                                    id="purchase_date"
                                    type="date"
                                    name="purchase_date"
                                    value={
                                        formData.purchase_date
                                    }
                                    onChange={handleChange}
                                />

                            </div>


                            {/* EXPIRY DATE */}

                            <div className="form-group">

                                <label htmlFor="expiry_date">
                                    Expiry Date
                                </label>

                                <input
                                    id="expiry_date"
                                    type="date"
                                    name="expiry_date"
                                    value={
                                        formData.expiry_date
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>


                    {/* ==============================
                        DESCRIPTION
                    ============================== */}

                    <div className="form-section">

                        <h2>Additional Information</h2>

                        <div className="form-group">

                            <label htmlFor="description">
                                Description
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter additional information about this inventory item..."
                                rows="5"
                            />

                        </div>

                    </div>


                    {/* ==============================
                        BUTTONS
                    ============================== */}

                    <div className="form-actions">

                        <Link
                            to="/inventory"
                            className="btn btn-secondary"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >

                            {loading
                                ? "Saving..."
                                : isEditMode
                                    ? "Update Inventory"
                                    : "Save Inventory"}

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default InventoryForm;