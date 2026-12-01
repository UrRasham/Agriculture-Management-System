import { useEffect, useState } from "react";
import "../../styles/income.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const IncomeForm = () => {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEditMode = Boolean(id);


    // ==========================================
    // STATE
    // ==========================================

    const [farms, setFarms] = useState([]);
    const [crops, setCrops] = useState([]);

    const [formData, setFormData] = useState({
        farm_id: "",
        crop_id: "",
        source: "",
        description: "",
        amount: "",
        income_date: ""
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH FARMS
    // ==========================================

    const fetchFarms = async () => {

        try {

            const response = await api.get("/farms");

            console.log("Farms API response:", response.data);

            if (response.data.success) {

                // Handle different possible response structures
                const farmData =
                    response.data.data ||
                    response.data.farms ||
                    [];

                setFarms(
                    Array.isArray(farmData)
                        ? farmData
                        : []
                );

            } else {

                setError(
                    response.data.message ||
                    "Unable to load farms"
                );
            }

        } catch (error) {

            console.error(
                "Fetch farms error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load farms"
            );
        }
    };


    // ==========================================
    // FETCH CROPS
    // ==========================================

    const fetchCrops = async (farmId = "") => {

        try {

            const response = await api.get("/crops");

            console.log("Crops API response:", response.data);

            if (response.data.success) {

                const cropData =
                    response.data.data ||
                    response.data.crops ||
                    [];

                let cropList = Array.isArray(cropData)
                    ? cropData
                    : [];


                // Filter crops according to selected farm
                if (farmId) {

                    cropList = cropList.filter(
                        (crop) =>
                            Number(crop.farm_id) ===
                            Number(farmId)
                    );
                }

                setCrops(cropList);

            } else {

                setCrops([]);
            }

        } catch (error) {

            console.error(
                "Fetch crops error:",
                error
            );

            setCrops([]);
        }
    };


    // ==========================================
    // FETCH INCOME FOR EDIT
    // ==========================================

    const fetchIncome = async () => {

        if (!isEditMode) {
            return;
        }

        try {

            const response =
                await api.get(`/incomes/${id}`);

            console.log(
                "Income API response:",
                response.data
            );

            if (response.data.success) {

                const income =
                    response.data.data;

                setFormData({
                    farm_id: income.farm_id || "",
                    crop_id: income.crop_id || "",
                    source: income.source || "",
                    description: income.description || "",
                    amount: income.amount || "",
                    income_date: income.income_date
                        ? String(
                            income.income_date
                        ).substring(0, 10)
                        : ""
                });

                // Load crops belonging to selected farm
                if (income.farm_id) {
                    await fetchCrops(income.farm_id);
                }

            } else {

                setError(
                    response.data.message ||
                    "Unable to load income"
                );
            }

        } catch (error) {

            console.error(
                "Fetch income error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load income"
            );
        }
    };


    // ==========================================
    // INITIAL LOAD
    // ==========================================

    useEffect(() => {

        const loadData = async () => {

            try {

                setFetching(true);
                setError("");

                await fetchFarms();

                if (!isEditMode) {
                    await fetchCrops();
                }

                await fetchIncome();

            } finally {

                setFetching(false);
            }
        };

        loadData();

    }, [id]);


    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = async (e) => {

        const { name, value } = e.target;


        // When farm changes
        if (name === "farm_id") {

            setFormData((previous) => ({
                ...previous,
                farm_id: value,
                crop_id: ""
            }));

            // Load crops for selected farm
            if (value) {
                await fetchCrops(value);
            } else {
                setCrops([]);
            }

            return;
        }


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

                farm_id: Number(
                    formData.farm_id
                ),

                crop_id: formData.crop_id
                    ? Number(formData.crop_id)
                    : null,

                source:
                    formData.source.trim(),

                description:
                    formData.description.trim(),

                amount:
                    Number(formData.amount),

                income_date:
                    formData.income_date
            };


            console.log(
                "Income data being submitted:",
                data
            );


            let response;


            if (isEditMode) {

                response = await api.put(
                    `/incomes/${id}`,
                    data
                );

            } else {

                response = await api.post(
                    "/incomes",
                    data
                );
            }


            if (response.data.success) {

                navigate("/income");

            } else {

                setError(
                    response.data.message ||
                    "Unable to save income"
                );
            }

        } catch (error) {

            console.error(
                "Save income error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to save income"
            );

        } finally {

            setLoading(false);
        }
    };


    // ==========================================
    // LOADING
    // ==========================================

    if (fetching) {

        return (
            <div className="page-container">

                <div className="loading-state">
                    Loading income form...
                </div>

            </div>
        );
    }


    // ==========================================
    // FORM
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
                            ? "Edit Income"
                            : "Add Income"}
                    </h1>

                    <p>
                        {isEditMode
                            ? "Update your income record"
                            : "Record a new agricultural income"}
                    </p>

                </div>


                <Link
                    to="/income"
                    className="secondary-button"
                >
                    ← Back to Income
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


                    {/* ==================================
                        FARM
                    ================================== */}

                    <div className="form-group">

                        <label htmlFor="farm_id">

                            Farm <span>*</span>

                        </label>


                        <select
                            id="farm_id"
                            name="farm_id"
                            value={formData.farm_id}
                            onChange={handleChange}
                            required
                        >

                            <option value="">
                                Select Farm
                            </option>


                            {farms.length > 0 ? (

                                farms.map((farm) => (

                                    <option
                                        key={farm.farm_id}
                                        value={farm.farm_id}
                                    >
                                        {farm.farm_name}
                                    </option>

                                ))

                            ) : (

                                <option
                                    value=""
                                    disabled
                                >
                                    No farms available
                                </option>

                            )}

                        </select>


                        {farms.length === 0 && (

                            <small className="form-help">

                                No farms found. Please create a
                                farm first.

                            </small>

                        )}

                    </div>


                    {/* ==================================
                        CROP
                    ================================== */}

                    <div className="form-group">

                        <label htmlFor="crop_id">
                            Crop
                        </label>


                        <select
                            id="crop_id"
                            name="crop_id"
                            value={formData.crop_id}
                            onChange={handleChange}
                            disabled={!formData.farm_id}
                        >

                            <option value="">
                                No specific crop
                            </option>


                            {crops.map((crop) => (

                                <option
                                    key={crop.crop_id}
                                    value={crop.crop_id}
                                >
                                    {crop.crop_name}
                                </option>

                            ))}

                        </select>


                        <small>
                            {formData.farm_id
                                ? crops.length > 0
                                    ? "Select a crop related to this income."
                                    : "No crops found for this farm."
                                : "Select a farm first to see its crops."
                            }
                        </small>

                    </div>


                    {/* ==================================
                        SOURCE
                    ================================== */}

                    <div className="form-group">

                        <label htmlFor="source">

                            Income Source <span>*</span>

                        </label>


                        <input
                            type="text"
                            id="source"
                            name="source"
                            value={formData.source}
                            onChange={handleChange}
                            placeholder="e.g. Crop Sales"
                            maxLength="100"
                            required
                        />

                    </div>


                    {/* ==================================
                        AMOUNT
                    ================================== */}

                    <div className="form-group">

                        <label htmlFor="amount">

                            Amount (Rs.) <span>*</span>

                        </label>


                        <input
                            type="number"
                            id="amount"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            placeholder="e.g. 25000"
                            min="0.01"
                            step="0.01"
                            required
                        />

                    </div>


                    {/* ==================================
                        INCOME DATE
                    ================================== */}

                    <div className="form-group">

                        <label htmlFor="income_date">

                            Income Date <span>*</span>

                        </label>


                        <input
                            type="date"
                            id="income_date"
                            name="income_date"
                            value={formData.income_date}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* ==================================
                        DESCRIPTION
                    ================================== */}

                    <div className="form-group">

                        <label htmlFor="description">
                            Description
                        </label>


                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter additional details..."
                            rows="4"
                        />

                    </div>


                    {/* ==================================
                        ACTIONS
                    ================================== */}

                    <div className="form-actions">

                        <Link
                            to="/income"
                            className="secondary-button"
                        >
                            Cancel
                        </Link>


                        <button
                            type="submit"
                            className="primary-button"
                            disabled={
                                loading ||
                                farms.length === 0
                            }
                        >

                            {loading
                                ? "Saving..."
                                : isEditMode
                                    ? "Update Income"
                                    : "Save Income"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};


export default IncomeForm;