import { useEffect, useState } from "react";
import "../../styles/activity.css";
import {
    Link,
    useParams
} from "react-router-dom";

import api from "../../services/api";

const ActivityDetails = () => {

    const { id } = useParams();

    const [activity, setActivity] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

        const fetchActivity = async () => {

            try {

                const response = await api.get(
                    `/activities/${id}`
                );

                setActivity(
                    response.data.activity
                );

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Failed to load activity."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchActivity();

    }, [id]);


    if (loading) {

        return (
            <div className="dashboard-card text-center">
                <p>
                    Loading activity...
                </p>
            </div>
        );

    }


    if (error) {

        return (
            <div className="alert alert-danger">
                {error}
            </div>
        );

    }


    return (
        <div className="activity-details-page">

            <div className="page-header">

                <div>

                    <h2>
                        {activity.activity_type} 🌾
                    </h2>

                    <p>
                        Farming activity details
                    </p>

                </div>

                <Link
                    to="/activities"
                    className="btn btn-outline-secondary"
                >
                    ← Back to Activities
                </Link>

            </div>


            <div className="details-card">

                <div className="details-icon">
                    🌾
                </div>

                <h3>
                    {activity.activity_type}
                </h3>

                <p className="text-muted">
                    🌱 {activity.crop_name}
                    {" • "}
                    🚜 {activity.farm_name}
                </p>


                <div className="details-grid">

                    <div className="detail-item">

                        <small>
                            Activity Date
                        </small>

                        <strong>
                            {activity.activity_date
                                ? new Date(
                                    activity.activity_date
                                ).toLocaleDateString()
                                : "N/A"}
                        </strong>

                    </div>


                    <div className="detail-item">

                        <small>
                            Quantity
                        </small>

                        <strong>
                            {activity.quantity
                                ? `${activity.quantity} ${
                                    activity.quantity_unit || ""
                                }`
                                : "Not specified"}
                        </strong>

                    </div>


                    <div className="detail-item">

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


                    <div className="detail-item">

                        <small>
                            Activity ID
                        </small>

                        <strong>
                            #{activity.activity_id}
                        </strong>

                    </div>

                </div>


                <div className="description-section">

                    <h5>
                        Description
                    </h5>

                    <p>
                        {activity.description ||
                            "No description provided."}
                    </p>

                </div>


                <div className="mt-4">

                    <Link
                        to={`/activities/edit/${activity.activity_id}`}
                        className="btn btn-success"
                    >
                        Edit Activity
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default ActivityDetails;