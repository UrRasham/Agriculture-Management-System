import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import Dashboard from "./pages/farmer/Dashboard";


// ==========================================
// FARM PAGES
// ==========================================

import Farms from "./pages/farmer/Farms";
import FarmForm from "./pages/farmer/FarmForm";
import FarmDetails from "./pages/farmer/FarmDetails";


// ==========================================
// CROP PAGES
// ==========================================

import Crops from "./pages/farmer/Crops";
import CropForm from "./pages/farmer/CropForm";
import CropDetails from "./pages/farmer/CropDetails";


// ==========================================
// ACTIVITY PAGES
// ==========================================

import Activities from "./pages/farmer/Activities";
import ActivityForm from "./pages/farmer/ActivityForm";
import ActivityDetails from "./pages/farmer/ActivityDetails";


// ==========================================
// HARVEST PAGES
// ==========================================

import Harvests from "./pages/farmer/Harvests";
import HarvestForm from "./pages/farmer/HarvestForm";
import HarvestDetails from "./pages/farmer/HarvestDetails";


// ==========================================
// EXPENSE PAGES
// ==========================================

import Expenses from "./pages/farmer/Expenses";
import ExpenseForm from "./pages/farmer/ExpenseForm";
import ExpenseDetails from "./pages/farmer/ExpenseDetails";


// ==========================================
// INCOME PAGES
// ==========================================

import Incomes from "./pages/farmer/Incomes";
import IncomeForm from "./pages/farmer/IncomeForm";
import IncomeDetails from "./pages/farmer/IncomeDetails";


// ==========================================
// INVENTORY PAGES
// ==========================================

import Inventory from "./pages/farmer/Inventory";
import InventoryForm from "./pages/farmer/InventoryForm";
import InventoryDetails from "./pages/farmer/InventoryDetails";


// ==========================================
// REPORT PAGES
// ==========================================

import Reports from "./pages/farmer/Reports";


// ==========================================
// PROFILE PAGE
// ==========================================

import Profile from "./pages/farmer/Profile";


// ==========================================
// COMPONENTS
// ==========================================

import FarmerLayout from "./components/FarmerLayout";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {

    return (
        <Routes>

            {/* ==========================================
                PUBLIC ROUTES
            ========================================== */}

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />


            {/* ==========================================
                PROTECTED FARMER ROUTES
            ========================================== */}

            <Route
                element={
                    <ProtectedRoute>
                        <FarmerLayout />
                    </ProtectedRoute>
                }
            >

                {/* ======================================
                    DASHBOARD
                ====================================== */}

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />


                {/* ======================================
                    FARM ROUTES
                ====================================== */}

                <Route
                    path="/farms"
                    element={<Farms />}
                />

                <Route
                    path="/farms/add"
                    element={<FarmForm />}
                />

                <Route
                    path="/farms/:id"
                    element={<FarmDetails />}
                />

                <Route
                    path="/farms/edit/:id"
                    element={<FarmForm />}
                />


                {/* ======================================
                    CROP ROUTES
                ====================================== */}

                <Route
                    path="/crops"
                    element={<Crops />}
                />

                <Route
                    path="/crops/add"
                    element={<CropForm />}
                />

                <Route
                    path="/crops/:id"
                    element={<CropDetails />}
                />

                <Route
                    path="/crops/edit/:id"
                    element={<CropForm />}
                />


                {/* ======================================
                    ACTIVITY ROUTES
                ====================================== */}

                <Route
                    path="/activities"
                    element={<Activities />}
                />

                <Route
                    path="/activities/add"
                    element={<ActivityForm />}
                />

                <Route
                    path="/activities/:id"
                    element={<ActivityDetails />}
                />

                <Route
                    path="/activities/edit/:id"
                    element={<ActivityForm />}
                />


                {/* ======================================
                    HARVEST ROUTES
                ====================================== */}

                <Route
                    path="/harvests"
                    element={<Harvests />}
                />

                <Route
                    path="/harvests/add"
                    element={<HarvestForm />}
                />

                <Route
                    path="/harvests/:id"
                    element={<HarvestDetails />}
                />

                <Route
                    path="/harvests/edit/:id"
                    element={<HarvestForm />}
                />


                {/* ======================================
                    EXPENSE ROUTES
                ====================================== */}

                <Route
                    path="/expenses"
                    element={<Expenses />}
                />

                <Route
                    path="/expenses/add"
                    element={<ExpenseForm />}
                />

                <Route
                    path="/expenses/:id"
                    element={<ExpenseDetails />}
                />

                <Route
                    path="/expenses/edit/:id"
                    element={<ExpenseForm />}
                />


                {/* ======================================
                    INCOME ROUTES
                ====================================== */}

                <Route
                    path="/income"
                    element={<Incomes />}
                />

                <Route
                    path="/income/add"
                    element={<IncomeForm />}
                />

                <Route
                    path="/income/:id"
                    element={<IncomeDetails />}
                />

                <Route
                    path="/income/edit/:id"
                    element={<IncomeForm />}
                />


                {/* ======================================
                    INVENTORY ROUTES
                ====================================== */}

                {/* All Inventory Items */}

                <Route
                    path="/inventory"
                    element={<Inventory />}
                />

                {/* Add Inventory */}

                <Route
                    path="/inventory/add"
                    element={<InventoryForm />}
                />

                {/* View Inventory */}

                <Route
                    path="/inventory/:id"
                    element={<InventoryDetails />}
                />

                {/* Edit Inventory */}

                <Route
                    path="/inventory/edit/:id"
                    element={<InventoryForm />}
                />


                {/* ======================================
                    REPORT ROUTE
                ====================================== */}

                <Route
                    path="/reports"
                    element={<Reports />}
                />


                {/* ======================================
                    PROFILE ROUTE
                ====================================== */}

                <Route
                    path="/profile"
                    element={<Profile />}
                />

            </Route>


            {/* ==========================================
                DEFAULT ROUTE
            ========================================== */}

            <Route
                path="*"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />

        </Routes>
    );
}

export default App;