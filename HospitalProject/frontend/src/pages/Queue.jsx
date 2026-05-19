import { useNavigate } from "react-router-dom";

function Queue() {

    const navigate = useNavigate();

    const queueData = JSON.parse(
        localStorage.getItem(
            "appointment"
        )
    );

    const handleCancel = () => {

        localStorage.removeItem(
            "appointment"
        );

        alert(
            "Appointment Cancelled"
        );

        navigate("/dashboard");
    };

    if (!queueData) {

        return (

            <div className="queue-page">

                <div className="queue-card">

                    <h1>
                        No Queue Data Found
                    </h1>

                </div>

            </div>
        );
    }

    return (

        <div className="queue-page">

            <div className="queue-card">

                <h1>
                    Live Queue Status
                </h1>

                <div className="queue-info">

                    <p>
                        <strong>
                            Patient:
                        </strong>

                        {" "}
                        {queueData.patientName}
                    </p>

                    <p>
                        <strong>
                            Doctor:
                        </strong>

                        {" "}
                        {queueData.doctor}
                    </p>

                    <p>
                        <strong>
                            Date:
                        </strong>

                        {" "}
                        {queueData.date}
                    </p>

                    <p>
                        <strong>
                            Time:
                        </strong>

                        {" "}
                        {queueData.time}
                    </p>

                </div>

                <h2>
                    Token #
                    {queueData.token}
                </h2>

                <button
                    className="cancel-btn"
                    onClick={handleCancel}
                >
                    Cancel Appointment
                </button>

            </div>

        </div>
    );
}

export default Queue;