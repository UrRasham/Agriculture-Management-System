import { useEffect, useState } from "react";
import "../../styles/harvest.css";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const HarvestForm = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);

    const [crops, setCrops] = useState([]);

    const [formData, setFormData] = useState({
        crop_id: "",
        harvest_date: "",
        quantity: "",
        unit: "kg",
        quality: "",
        selling_price: "",
        notes: ""
    });

    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH CROPS
    // ==========================================

    const fetchCrops = async () => {

        try {

            const response = await api.get("/crops");

            if (response.data.success) {

                setCrops(response.data.crops || []);

            } else {

                setError(
                    response.data.message ||
                    "Failed to load crops"
                );

            }

        } catch (error) {

            console.error("Fetch crops error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to load crops"
            );

        }

    };


    // ==========================================
    // FETCH HARVEST FOR EDIT
    // ==========================================

    const fetchHarvest = async () => {

        if (!isEditMode) {
            return;
        }

        try {

            const response =
                await api.get(`/harvests/${id}`);

            if (response.data.success) {

                const harvest = response.data.harvest;

                setFormData({
                    crop_id: harvest.crop_id || "",
                    harvest_date:
                        harvest.harvest_date
                            ? harvest.harvest_date.substring(0, 10)
                            : "",
                    quantity: harvest.quantity || "",
                    unit: harvest.unit || "kg",
                    quality: harvest.quality || "",
                    selling_price:
                        harvest.selling_price || "",
                    notes: harvest.notes || ""
                });

            } else {

                setError(
                    response.data.message ||
                    "Failed to load harvest"
                );

            }

        } catch (error) {

            console.error("Fetch harvest error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to load harvest"
            );

        }

    };


    // ==========================================
    // INITIAL LOAD
    // ==========================================

    useEffect(() => {

        const loadData = async () => {

            setLoadingData(true);

            await fetchCrops();
            await fetchHarvest();

            setLoadingData(false);

        };

        loadData();

    }, [id]);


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
    // REVENUE CALCULATION
    // ==========================================

    const quantity =
        Number(formData.quantity) || 0;

    const sellingPrice =
        Number(formData.selling_price) || 0;

    const totalRevenue =
        quantity * sellingPrice;


    // ==========================================
    // SUBMIT
    // ==========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        if (!formData.crop_id) {

            setError("Please select a crop.");
            return;

        }


        if (!formData.harvest_date) {

            setError("Please select the harvest date.");
            return;

        }


        if (
            !formData.quantity ||
            Number(formData.quantity) <= 0
        ) {

            setError(
                "Quantity must be greater than zero."
            );

            return;

        }


        if (
            formData.selling_price !== "" &&
            Number(formData.selling_price) < 0
        ) {

            setError(
                "Selling price cannot be negative."
            );

            return;

        }


        try {

            setLoading(true);

            const data = {

                crop_id: Number(formData.crop_id),

                harvest_date:
                    formData.harvest_date,

                quantity:
                    Number(formData.quantity),

                unit:
                    formData.unit,

                quality:
                    formData.quality.trim() || null,

                selling_price:
                    formData.selling_price === ""
                        ? 0
                        : Number(formData.selling_price),

                notes:
                    formData.notes.trim() || null

            };


            if (isEditMode) {

                await api.put(
                    `/harvests/${id}`,
                    data
                );

            } else {

                await api.post(
                    "/harvests",
                    data
                );

            }


            navigate("/harvests");

        } catch (error) {

            console.error(
                "Save harvest error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to save harvest"
            );

        } finally {

            setLoading(false);

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loadingData) {

        return (
            <div className="harvest-page">

                <div className="harvest-loading">

                    <div className="loading-spinner">
                        🌾
                    </div>

                    <p>
                        Loading harvest form...
                    </p>

                </div>

            </div>
        );

    }


    return (

        <div className="harvest-page">

            {/* ==================================
                PAGE HEADER
            =================================== */}

            <div className="harvest-page-header">

                <div className="harvest-title-area">

                    <div className="harvest-title-icon">
                        🌾
                    </div>

                    <div>

                        <h1>
                            {isEditMode
                                ? "Edit Harvest"
                                : "Add New Harvest"}
                        </h1>

                        <p>
                            {isEditMode
                                ? "Update your harvest information"
                                : "Record the harvest from your crop"}
                        </p>

                    </div>

                </div>

                <button
                    type="button"
                    className="harvest-back-button"
                    onClick={() => navigate("/harvests")}
                >
                    ← Back to Harvests
                </button>

            </div>


            {/* ==================================
                ERROR
            =================================== */}

            {error && (

                <div className="harvest-error">

                    <span>⚠️</span>

                    <span>
                        {error}
                    </span>

                </div>

            )}


            {/* ==================================
                FORM CARD
            =================================== */}

            <div className="harvest-form-card">

                <div className="harvest-form-header">

                    <div>

                        <h2>
                            Harvest Information
                        </h2>

                        <p>
                            Enter the details of your harvested crop.
                        </p>

                    </div>

                    <span className="required-text">
                        * Required fields
                    </span>

                </div>


                <form onSubmit={handleSubmit}>

                    <div className="harvest-form-body">


                        {/* ==================================
                            CROP
                        =================================== */}

                        <div className="harvest-form-group full-width">

                            <label htmlFor="crop_id">

                                Crop

                                <span className="required">
                                    *
                                </span>

                            </label>

                            <select
                                id="crop_id"
                                name="crop_id"
                                value={formData.crop_id}
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select the crop
                                </option>

                                {crops.map((crop) => (

                                    <option
                                        key={crop.crop_id}
                                        value={crop.crop_id}
                                    >
                                        {crop.crop_name}

                                        {crop.farm_name
                                            ? ` — ${crop.farm_name}`
                                            : ""}

                                    </option>

                                ))}

                            </select>

                        </div>


                        {/* ==================================
                            DATE
                        =================================== */}

                        <div className="harvest-form-group">

                            <label htmlFor="harvest_date">

                                Harvest Date

                                <span className="required">
                                    *
                                </span>

                            </label>

                            <input
                                type="date"
                                id="harvest_date"
                                name="harvest_date"
                                value={formData.harvest_date}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        {/* ==================================
                            QUANTITY
                        =================================== */}

                        <div className="harvest-form-group">

                            <label htmlFor="quantity">

                                Quantity

                                <span className="required">
                                    *
                                </span>

                            </label>

                            <div className="quantity-wrapper">

                                <input
                                    type="number"
                                    id="quantity"
                                    name="quantity"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    min="0.01"
                                    step="0.01"
                                    placeholder="Enter quantity"
                                    required
                                />

                                <select
                                    name="unit"
                                    value={formData.unit}
                                    onChange={handleChange}
                                >

                                    <option value="kg">
                                        kg
                                    </option>

                                    <option value="ton">
                                        ton
                                    </option>

                                    <option value="quintal">
                                        quintal
                                    </option>

                                    <option value="bag">
                                        bag
                                    </option>

                                    <option value="piece">
                                        piece
                                    </option>

                                    <option value="crate">
                                        crate
                                    </option>

                                    <option value="liter">
                                        liter
                                    </option>

                                    <option value="other">
                                        other
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* ==================================
                            QUALITY
                        =================================== */}

                        <div className="harvest-form-group">

                            <label htmlFor="quality">

                                Quality

                            </label>

                            <select
                                id="quality"
                                name="quality"
                                value={formData.quality}
                                onChange={handleChange}
                            >

                                <option value="">
                                    Select quality
                                </option>

                                <option value="Premium">
                                    Premium
                                </option>

                                <option value="Grade A">
                                    Grade A
                                </option>

                                <option value="Grade B">
                                    Grade B
                                </option>

                                <option value="Grade C">
                                    Grade C
                                </option>

                                <option value="Standard">
                                    Standard
                                </option>

                            </select>

                        </div>


                        {/* ==================================
                            SELLING PRICE
                        =================================== */}

                        <div className="harvest-form-group">

                            <label htmlFor="selling_price">

                                Selling Price

                            </label>

                            <div className="price-input">

                                <span>
                                    NPR
                                </span>

                                <input
                                    type="number"
                                    id="selling_price"
                                    name="selling_price"
                                    value={formData.selling_price}
                                    onChange={handleChange}
                                    min="0"
                                    step="0.01"
                                    placeholder="Price per unit"
                                />

                            </div>

                            <small>
                                Price per selected unit.
                            </small>

                        </div>


                        {/* ==================================
                            REVENUE
                        =================================== */}

                        <div className="harvest-revenue-box">

                            <div className="revenue-left">

                                <div className="revenue-icon">
                                    💰
                                </div>

                                <div>

                                    <span>
                                        Estimated Total Revenue
                                    </span>

                                    <strong>

                                        NPR{" "}

                                        {totalRevenue.toLocaleString(
                                            "en-NP",
                                            {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2
                                            }
                                        )}

                                    </strong>

                                </div>

                            </div>


                            <div className="revenue-calculation">

                                {quantity || 0}{" "}
                                {formData.unit || "unit"}

                                {" × "}

                                NPR{" "}
                                {sellingPrice || 0}

                            </div>

                        </div>


                        {/* ==================================
                            NOTES
                        =================================== */}

                        <div className="harvest-form-group full-width">

                            <label htmlFor="notes">

                                Notes

                            </label>

                            <textarea
                                id="notes"
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                rows="5"
                                placeholder="Add any additional information about this harvest..."
                            />

                        </div>

                    </div>


                    {/* ==================================
                        FORM FOOTER
                    =================================== */}

                    <div className="harvest-form-footer">

                        <button
                            type="button"
                            className="harvest-cancel-button"
                            onClick={() =>
                                navigate("/harvests")
                            }
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="harvest-save-button"
                            disabled={loading}
                        >

                            {loading
                                ? "Saving..."
                                : isEditMode
                                    ? "✓ Update Harvest"
                                    : "✓ Save Harvest"}

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default HarvestForm;