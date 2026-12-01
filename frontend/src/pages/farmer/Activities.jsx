import { useEffect, useState } from "react";
import "../../styles/activity.css";
import { Link } from "react-router-dom";
import api from "../../services/api";

const Activities = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchActivities = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/activities");

            setActivities(response.data.activities || []);
        } catch (error) {
            console.error("Fetch activities error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to load activities."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchActivities();
    }, []);

    const handleDelete = async (activityId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this activity?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await api.delete(`/activities/${activityId}`);

            setActivities((currentActivities) =>
                currentActivities.filter(
                    (activity) =>
                        activity.activity_id !== activityId
                )
            );
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to delete activity."
            );
        }
    };

    return (
        <div className="activities-page">

            <div className="page-header">

                <div>
                    <h2>Farming Activities 🌾</h2>

                    <p>
                        Track activities performed on your crops.
                    </p>
                </div>

                <Link
                    to="/activities/add"
                    className="btn btn-success"
                >
                    + Add Activity
                </Link>

            </div>


            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}


            {loading ? (

                <div className="dashboard-card text-center">
                    <p className="mb-0">
                        Loading activities...
                    </p>
                </div>

            ) : activities.length === 0 ? (

                <div className="empty-state">

                    <div className="empty-icon">
                        🌾
                    </div>

                    <h4>No Activities Recorded Yet</h4>

                    <p>
                        Start recording activities performed
                        on your crops.
                    </p>

                    <Link
                        to="/activities/add"
                        className="btn btn-success"
                    >
                        + Add Your First Activity
                    </Link>

                </div>

            ) : (

                <div className="activity-grid">

                    {activities.map((activity) => (

                        <div
                            className="activity-card"
                            key={activity.activity_id}
                        >

                            <div className="activity-header">

                                <div className="activity-icon">
                                    🌾
                                </div>

                                <div>

                                    <h5>
                                        {activity.activity_type}
                                    </h5>

                                    <span>
                                        🌱 {activity.crop_name}
                                    </span>

                                </div>

                            </div>


                            <div className="activity-info">

                                <div>
                                    <small>
                                        Farm
                                    </small>

                                    <strong>
                                        {activity.farm_name}
                                    </strong>
                                </div>


                                <div>
                                    <small>
                                        Date
                                    </small>

                                    <strong>
                                        {activity.activity_date
                                            ? new Date(
                                                activity.activity_date
                                            ).toLocaleDateString()
                                            : "N/A"}
                                    </strong>
                                </div>


                                <div>
                                    <small>
                                        Quantity
                                    </small>

                                    <strong>
                                        {activity.quantity
                                            ? `${activity.quantity} ${
                                                activity.quantity_unit || ""
                                            }`
                                            : "N/A"}
                                    </strong>
                                </div>


                                <div>
                                    <small>
                                        Cost
                                    </small>

                                    <strong>
                                        NPR{" "}
                                        {Number(
                                            activity.cost || 0
                                        ).toLocaleString()}
                                    </strong>
                                </div>

                            </div>


                            {activity.description && (
                                <p className="activity-description">
                                    {activity.description}
                                </p>
                            )}


                            <div className="activity-actions">

                                <Link
                                    to={`/activities/${activity.activity_id}`}
                                    className="btn btn-outline-success btn-sm"
                                >
                                    View
                                </Link>

                                <Link
                                    to={`/activities/edit/${activity.activity_id}`}
                                    className="btn btn-outline-primary btn-sm"
                                >
                                    Edit
                                </Link>

                                <button
                                    className="btn btn-outline-danger btn-sm"
                                    onClick={() =>
                                        handleDelete(
                                            activity.activity_id
                                        )
                                    }
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default Activities;