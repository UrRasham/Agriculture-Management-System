import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import "../../styles/profile.css";

const Profile = () => {
    const { user } = useAuth();

    // ==========================================
    // PROFILE STATE
    // ==========================================

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // ==========================================
    // EDIT PROFILE STATE
    // ==========================================

    const [editing, setEditing] = useState(false);

    const [profileForm, setProfileForm] = useState({
        full_name: "",
        email: "",
        phone: "",
        address: ""
    });

    const [savingProfile, setSavingProfile] = useState(false);

    // ==========================================
    // PASSWORD STATE
    // ==========================================

    const [passwordForm, setPasswordForm] = useState({
        current_password: "",
        new_password: "",
        confirm_password: ""
    });

    const [changingPassword, setChangingPassword] = useState(false);

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // ==========================================
    // FETCH PROFILE
    // ==========================================

    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/auth/profile");

            if (response.data.success) {
                const profileData = response.data.user;

                setProfile(profileData);

                setProfileForm({
                    full_name: profileData.full_name || "",
                    email: profileData.email || "",
                    phone: profileData.phone || "",
                    address: profileData.address || ""
                });
            } else {
                setError(
                    response.data.message ||
                    "Failed to load profile"
                );
            }

        } catch (err) {
            console.error("Fetch profile error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to load profile"
            );
        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // LOAD PROFILE
    // ==========================================

    useEffect(() => {
        fetchProfile();
    }, []);

    // ==========================================
    // PROFILE INPUT CHANGE
    // ==========================================

    const handleProfileChange = (e) => {
        const { name, value } = e.target;

        setProfileForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // ==========================================
    // PASSWORD INPUT CHANGE
    // ==========================================

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPasswordForm((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // ==========================================
    // START EDITING
    // ==========================================

    const handleEdit = () => {
        setSuccess("");
        setError("");

        setProfileForm({
            full_name: profile?.full_name || "",
            email: profile?.email || "",
            phone: profile?.phone || "",
            address: profile?.address || ""
        });

        setEditing(true);
    };

    // ==========================================
    // CANCEL EDIT
    // ==========================================

    const handleCancelEdit = () => {
        setEditing(false);

        setProfileForm({
            full_name: profile?.full_name || "",
            email: profile?.email || "",
            phone: profile?.phone || "",
            address: profile?.address || ""
        });
    };

    // ==========================================
    // UPDATE PROFILE
    // ==========================================

    const handleProfileSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!profileForm.full_name.trim()) {
            setError("Full name is required.");
            return;
        }

        if (!profileForm.email.trim()) {
            setError("Email address is required.");
            return;
        }

        try {
            setSavingProfile(true);

            const response = await api.put(
                "/auth/profile",
                profileForm
            );

            if (response.data.success) {
                setProfile(response.data.user);

                setProfileForm({
                    full_name: response.data.user.full_name || "",
                    email: response.data.user.email || "",
                    phone: response.data.user.phone || "",
                    address: response.data.user.address || ""
                });

                setEditing(false);

                setSuccess(
                    "Profile updated successfully."
                );
            }

        } catch (err) {
            console.error("Update profile error:", err);

            setError(
                err.response?.data?.message ||
                "Failed to update profile"
            );
        } finally {
            setSavingProfile(false);
        }
    };

    // ==========================================
    // CHANGE PASSWORD
    // ==========================================

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !passwordForm.current_password ||
            !passwordForm.new_password ||
            !passwordForm.confirm_password
        ) {
            setError("Please fill in all password fields.");
            return;
        }

        if (passwordForm.new_password.length < 6) {
            setError(
                "New password must be at least 6 characters."
            );
            return;
        }

        if (
            passwordForm.new_password !==
            passwordForm.confirm_password
        ) {
            setError(
                "New password and confirm password do not match."
            );
            return;
        }

        try {
            setChangingPassword(true);

            const response = await api.put(
                "/auth/change-password",
                {
                    current_password:
                        passwordForm.current_password,
                    new_password:
                        passwordForm.new_password
                }
            );

            if (response.data.success) {
                setSuccess(
                    "Password changed successfully."
                );

                setPasswordForm({
                    current_password: "",
                    new_password: "",
                    confirm_password: ""
                });
            }

        } catch (err) {
            console.error(
                "Change password error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to change password"
            );
        } finally {
            setChangingPassword(false);
        }
    };

    // ==========================================
    // DISPLAY VALUES
    // ==========================================

    const displayName =
        profile?.full_name ||
        user?.full_name ||
        user?.name ||
        "Farmer";

    const displayEmail =
        profile?.email ||
        user?.email ||
        "No email available";

    const displayRole =
        profile?.role ||
        user?.role ||
        "Farmer";

    const displayPhone =
        profile?.phone ||
        "Not provided";

    const displayAddress =
        profile?.address ||
        "Not provided";

    const displayStatus =
        profile?.status || "active";

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="profile-page">

                <div className="profile-header">
                    <div>
                        <h1>My Profile 👤</h1>
                        <p>
                            Manage your AgroManage account
                        </p>
                    </div>
                </div>

                <div className="profile-loading">
                    <div className="profile-spinner">
                        ⏳
                    </div>

                    <p>Loading profile...</p>
                </div>

            </div>
        );
    }

    // ==========================================
    // ERROR
    // ==========================================

    if (error && !profile) {
        return (
            <div className="profile-page">

                <div className="profile-header">
                    <div>
                        <h1>My Profile 👤</h1>
                        <p>
                            Manage your AgroManage account
                        </p>
                    </div>
                </div>

                <div className="profile-error">

                    <div className="profile-error-icon">
                        ⚠️
                    </div>

                    <h3>
                        Unable to load profile
                    </h3>

                    <p>{error}</p>

                    <button
                        className="profile-retry-btn"
                        onClick={fetchProfile}
                    >
                        🔄 Try Again
                    </button>

                </div>

            </div>
        );
    }

    return (
        <div className="profile-page">

            {/* ======================================
                PAGE HEADER
            ====================================== */}

            <div className="profile-header">

                <div>
                    <h1>
                        My Profile 👤
                    </h1>

                    <p>
                        Manage your AgroManage account
                    </p>
                </div>

                <button
                    className="profile-refresh-btn"
                    onClick={fetchProfile}
                >
                    🔄 Refresh
                </button>

            </div>


            {/* ======================================
                SUCCESS / ERROR MESSAGE
            ====================================== */}

            {success && (
                <div className="profile-success">
                    ✅ {success}
                </div>
            )}

            {error && profile && (
                <div className="profile-form-error">
                    ⚠️ {error}
                </div>
            )}


            {/* ======================================
                PROFILE HERO
            ====================================== */}

            <section className="profile-hero">

                <div className="profile-avatar">
                    {displayName
                        .charAt(0)
                        .toUpperCase()}
                </div>

                <div className="profile-hero-info">

                    <h2>{displayName}</h2>

                    <p>{displayEmail}</p>

                    <span className="profile-role">
                        🌾 {displayRole}
                    </span>

                </div>

            </section>


            {/* ======================================
                EDIT PROFILE
            ====================================== */}

            {editing ? (

                <section className="profile-section">

                    <div className="profile-section-title">

                        <div>
                            <h2>
                                Edit Profile ✏️
                            </h2>

                            <p>
                                Update your personal account information
                            </p>
                        </div>

                    </div>

                    <form
                        className="profile-form"
                        onSubmit={handleProfileSubmit}
                    >

                        <div className="profile-form-grid">

                            <div className="profile-form-group">

                                <label>
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="full_name"
                                    value={profileForm.full_name}
                                    onChange={handleProfileChange}
                                    placeholder="Enter your full name"
                                />

                            </div>


                            <div className="profile-form-group">

                                <label>
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={profileForm.email}
                                    onChange={handleProfileChange}
                                    placeholder="Enter your email"
                                />

                            </div>


                            <div className="profile-form-group">

                                <label>
                                    Phone Number
                                </label>

                                <input
                                    type="text"
                                    name="phone"
                                    value={profileForm.phone}
                                    onChange={handleProfileChange}
                                    placeholder="Enter your phone number"
                                />

                            </div>


                            <div className="profile-form-group">

                                <label>
                                    Address
                                </label>

                                <input
                                    type="text"
                                    name="address"
                                    value={profileForm.address}
                                    onChange={handleProfileChange}
                                    placeholder="Enter your address"
                                />

                            </div>

                        </div>


                        <div className="profile-form-actions">

                            <button
                                type="button"
                                className="profile-cancel-btn"
                                onClick={handleCancelEdit}
                                disabled={savingProfile}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="profile-save-btn"
                                disabled={savingProfile}
                            >
                                {savingProfile
                                    ? "Saving..."
                                    : "💾 Save Changes"}
                            </button>

                        </div>

                    </form>

                </section>

            ) : (

                <section className="profile-section">

                    <div className="profile-section-title">

                        <div>
                            <h2>
                                Account Information
                            </h2>

                            <p>
                                Your registered account details
                            </p>
                        </div>

                        <button
                            className="profile-edit-btn"
                            onClick={handleEdit}
                        >
                            ✏️ Edit Profile
                        </button>

                    </div>


                    <div className="profile-info-grid">

                        <div className="profile-info-card">

                            <div className="profile-info-icon">
                                👤
                            </div>

                            <div>
                                <span>Full Name</span>

                                <strong>
                                    {displayName}
                                </strong>
                            </div>

                        </div>


                        <div className="profile-info-card">

                            <div className="profile-info-icon">
                                📧
                            </div>

                            <div>
                                <span>Email Address</span>

                                <strong>
                                    {displayEmail}
                                </strong>
                            </div>

                        </div>


                        <div className="profile-info-card">

                            <div className="profile-info-icon">
                                📱
                            </div>

                            <div>
                                <span>Phone Number</span>

                                <strong>
                                    {displayPhone}
                                </strong>
                            </div>

                        </div>


                        <div className="profile-info-card">

                            <div className="profile-info-icon">
                                📍
                            </div>

                            <div>
                                <span>Address</span>

                                <strong>
                                    {displayAddress}
                                </strong>
                            </div>

                        </div>


                        <div className="profile-info-card">

                            <div className="profile-info-icon">
                                🌾
                            </div>

                            <div>
                                <span>Account Role</span>

                                <strong>
                                    {displayRole}
                                </strong>
                            </div>

                        </div>


                        <div className="profile-info-card">

                            <div className="profile-info-icon">
                                🟢
                            </div>

                            <div>
                                <span>Account Status</span>

                                <strong>
                                    {displayStatus}
                                </strong>
                            </div>

                        </div>

                    </div>

                </section>

            )}


            {/* ======================================
                CHANGE PASSWORD
            ====================================== */}

            <section className="profile-section">

                <div className="profile-section-title">

                    <div>
                        <h2>
                            Security & Password 🔒
                        </h2>

                        <p>
                            Keep your account secure by using a strong password
                        </p>
                    </div>

                </div>


                <form
                    className="profile-form"
                    onSubmit={handlePasswordSubmit}
                >

                    <div className="profile-password-grid">

                        {/* CURRENT PASSWORD */}

                        <div className="profile-form-group">

                            <label>
                                Current Password
                            </label>

                            <div className="password-input-wrapper">

                                <input
                                    type={
                                        showCurrentPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="current_password"
                                    value={
                                        passwordForm.current_password
                                    }
                                    onChange={handlePasswordChange}
                                    placeholder="Enter current password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowCurrentPassword(
                                            !showCurrentPassword
                                        )
                                    }
                                >
                                    {showCurrentPassword
                                        ? "🙈"
                                        : "👁️"}
                                </button>

                            </div>

                        </div>


                        {/* NEW PASSWORD */}

                        <div className="profile-form-group">

                            <label>
                                New Password
                            </label>

                            <div className="password-input-wrapper">

                                <input
                                    type={
                                        showNewPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="new_password"
                                    value={
                                        passwordForm.new_password
                                    }
                                    onChange={handlePasswordChange}
                                    placeholder="Enter new password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowNewPassword(
                                            !showNewPassword
                                        )
                                    }
                                >
                                    {showNewPassword
                                        ? "🙈"
                                        : "👁️"}
                                </button>

                            </div>

                        </div>


                        {/* CONFIRM PASSWORD */}

                        <div className="profile-form-group">

                            <label>
                                Confirm New Password
                            </label>

                            <div className="password-input-wrapper">

                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="confirm_password"
                                    value={
                                        passwordForm.confirm_password
                                    }
                                    onChange={handlePasswordChange}
                                    placeholder="Confirm new password"
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                >
                                    {showConfirmPassword
                                        ? "🙈"
                                        : "👁️"}
                                </button>

                            </div>

                        </div>

                    </div>


                    <div className="password-requirement">
                        <span>🔐</span>

                        <p>
                            Your new password must contain at least
                            6 characters.
                        </p>
                    </div>


                    <div className="profile-form-actions">

                        <button
                            type="submit"
                            className="profile-password-btn"
                            disabled={changingPassword}
                        >
                            {changingPassword
                                ? "Changing Password..."
                                : "🔒 Change Password"}
                        </button>

                    </div>

                </form>

            </section>


            {/* ======================================
                ABOUT ACCOUNT
            ====================================== */}

            <section className="profile-section">

                <div className="profile-section-title">

                    <h2>
                        About Your Account
                    </h2>

                    <p>
                        Information about your AgroManage account
                    </p>

                </div>


                <div className="profile-about-card">

                    <div className="profile-about-icon">
                        🌱
                    </div>

                    <div>

                        <h3>
                            Agricultural Management System
                        </h3>

                        <p>
                            Your account gives you access to
                            manage farms, crops, activities,
                            harvests, expenses, income,
                            inventory and reports.
                        </p>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default Profile;