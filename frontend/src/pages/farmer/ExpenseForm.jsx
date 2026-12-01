import { useEffect, useState } from "react";
import "../../styles/expense.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const ExpenseForm = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [farms, setFarms] = useState([]);
    const [crops, setCrops] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        farm_id: "",
        crop_id: "",
        category: "",
        description: "",
        amount: "",
        expense_date: ""

    });


    // ==========================================
    // FETCH FARMS
    // ==========================================

    const fetchFarms = async () => {

        try {

            const response = await api.get("/farms");

            if (response.data.success) {
                setFarms(response.data.farms || []);
            }

        } catch (err) {

            console.error("Error fetching farms:", err);

            setError(
                err.response?.data?.message ||
                "Failed to load farms"
            );
        }
    };


    // ==========================================
    // FETCH CROPS
    // ==========================================

    const fetchCrops = async () => {

        try {

            const response = await api.get("/crops");

            if (response.data.success) {
                setCrops(response.data.crops || []);
            }

        } catch (err) {

            console.error("Error fetching crops:", err);

        }
    };


    // ==========================================
    // FETCH EXPENSE FOR EDIT
    // ==========================================

    const fetchExpense = async () => {

        if (!isEditMode) {
            setLoading(false);
            return;
        }

        try {

            const response =
                await api.get(`/expenses/${id}`);

            if (response.data.success) {

                const expense =
                    response.data.expense;

                setFormData({

                    farm_id: expense.farm_id || "",

                    crop_id: expense.crop_id || "",

                    category: expense.category || "",

                    description:
                        expense.description || "",

                    amount: expense.amount || "",

                    expense_date:
                        expense.expense_date
                            ? expense.expense_date.substring(0, 10)
                            : ""

                });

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


    useEffect(() => {

        const loadData = async () => {

            await Promise.all([
                fetchFarms(),
                fetchCrops()
            ]);

            await fetchExpense();

            if (!isEditMode) {
                setLoading(false);
            }

        };

        loadData();

    }, [id]);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({

            ...prev,

            [name]: value

        }));

    };


    // ==========================================
    // SUBMIT
    // ==========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        // Validation

        if (!formData.farm_id) {

            setError("Please select a farm.");
            return;

        }

        if (!formData.category.trim()) {

            setError("Please select an expense category.");
            return;

        }

        if (
            !formData.amount ||
            Number(formData.amount) <= 0
        ) {

            setError(
                "Please enter a valid expense amount."
            );

            return;
        }

        if (!formData.expense_date) {

            setError(
                "Please select the expense date."
            );

            return;
        }


        try {

            setSaving(true);

            const data = {

                farm_id: Number(formData.farm_id),

                crop_id: formData.crop_id
                    ? Number(formData.crop_id)
                    : null,

                category:
                    formData.category.trim(),

                description:
                    formData.description.trim(),

                amount:
                    Number(formData.amount),

                expense_date:
                    formData.expense_date

            };


            if (isEditMode) {

                await api.put(
                    `/expenses/${id}`,
                    data
                );

            } else {

                await api.post(
                    "/expenses",
                    data
                );

            }


            navigate("/expenses");

        } catch (err) {

            console.error(
                "Save expense error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to save expense"
            );

        } finally {

            setSaving(false);

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="expense-form-page">

                <div className="expense-loading">
                    <div className="loading-spinner"></div>
                    <p>Loading...</p>
                </div>

            </div>
        );
    }


    return (

        <div className="expense-form-page">

            {/* =====================================
                HEADER
            ====================================== */}

            <div className="expense-form-header">

                <div>

                    <Link
                        to="/expenses"
                        className="expense-back-link"
                    >
                        ← Back to Expenses
                    </Link>

                    <h1>
                        {isEditMode
                            ? "Edit Expense ✏️"
                            : "Add New Expense 💰"
                        }
                    </h1>

                    <p>
                        {isEditMode
                            ? "Update your expense information"
                            : "Record an expense for your farm"
                        }
                    </p>

                </div>

            </div>


            {/* =====================================
                FORM CARD
            ====================================== */}

            <div className="expense-form-card">

                {error && (

                    <div className="expense-form-error">
                        ⚠️ {error}
                    </div>

                )}


                <form onSubmit={handleSubmit}>

                    {/* FARM */}

                    <div className="form-section">

                        <h2>Farm Information</h2>

                        <div className="form-grid">

                            <div className="form-group">

                                <label>
                                    Farm <span>*</span>
                                </label>

                                <select
                                    name="farm_id"
                                    value={formData.farm_id}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">
                                        Select Farm
                                    </option>

                                    {farms.map((farm) => (

                                        <option
                                            key={farm.farm_id}
                                            value={farm.farm_id}
                                        >
                                            {farm.farm_name}
                                        </option>

                                    ))}

                                </select>

                            </div>


                            {/* CROP */}

                            <div className="form-group">

                                <label>
                                    Crop
                                </label>

                                <select
                                    name="crop_id"
                                    value={formData.crop_id}
                                    onChange={handleChange}
                                >

                                    <option value="">
                                        General Farm Expense
                                    </option>

                                    {crops
                                        .filter(
                                            (crop) =>
                                                !formData.farm_id ||
                                                Number(crop.farm_id) ===
                                                Number(formData.farm_id)
                                        )
                                        .map((crop) => (

                                            <option
                                                key={crop.crop_id}
                                                value={crop.crop_id}
                                            >
                                                {crop.crop_name}
                                            </option>

                                        ))}

                                </select>

                                <small>
                                    Leave empty if this expense applies
                                    to the whole farm.
                                </small>

                            </div>

                        </div>

                    </div>


                    {/* EXPENSE INFORMATION */}

                    <div className="form-section">

                        <h2>Expense Information</h2>

                        <div className="form-grid">

                            <div className="form-group">

                                <label>
                                    Category <span>*</span>
                                </label>

                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">
                                        Select Category
                                    </option>

                                    <option value="Seeds">
                                        🌱 Seeds
                                    </option>

                                    <option value="Fertilizer">
                                        🧪 Fertilizer
                                    </option>

                                    <option value="Pesticides">
                                        🐛 Pesticides
                                    </option>

                                    <option value="Labor">
                                        👨‍🌾 Labor
                                    </option>

                                    <option value="Irrigation">
                                        💧 Irrigation
                                    </option>

                                    <option value="Equipment">
                                        🚜 Equipment
                                    </option>

                                    <option value="Transportation">
                                        🚚 Transportation
                                    </option>

                                    <option value="Electricity">
                                        ⚡ Electricity
                                    </option>

                                    <option value="Other">
                                        📦 Other
                                    </option>

                                </select>

                            </div>


                            <div className="form-group">

                                <label>
                                    Amount (NPR) <span>*</span>
                                </label>

                                <input
                                    type="number"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    placeholder="Enter amount"
                                    min="0"
                                    step="0.01"
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Expense Date <span>*</span>
                                </label>

                                <input
                                    type="date"
                                    name="expense_date"
                                    value={formData.expense_date}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                        </div>


                        <div className="form-group full-width">

                            <label>
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe what this expense was for..."
                                rows="5"
                            />

                        </div>

                    </div>


                    {/* ACTIONS */}

                    <div className="expense-form-actions">

                        <Link
                            to="/expenses"
                            className="expense-cancel-button"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="expense-save-button"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : isEditMode
                                    ? "Update Expense"
                                    : "Save Expense"
                            }
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default ExpenseForm;