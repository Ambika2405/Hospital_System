import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Appointments() {

    const navigate = useNavigate();

    const selectedDoctor =
        localStorage.getItem("selectedDoctor");

    const [patientName, setPatientName] =
        useState("");

    const [date, setDate] =
        useState("");

    const [time, setTime] =
        useState("");

    const handleBooking = () => {

        if (
            !patientName ||
            !date ||
            !time
        ) {

            alert(
                "Please fill all fields"
            );

            return;
        }

        const appointmentData = {

            patientName,

            doctor:
                selectedDoctor ||
                "Dr. Sharma",

            date,

            time,

            token:
                Math.floor(
                    Math.random() * 900
                ) + 100
        };

        localStorage.setItem(

            "appointment",

            JSON.stringify(
                appointmentData
            )
        );

        alert(
            "Appointment Booked Successfully"
        );

        navigate("/queue");
    };

    return (

        <div className="appointment-page">

            <div className="appointment-form">

                <h1>
                    Book Appointment
                </h1>

                <input
                    type="text"
                    placeholder="Patient Name"
                    value={patientName}
                    onChange={(e) =>
                        setPatientName(
                            e.target.value
                        )
                    }
                />

                <input
                    type="date"
                    value={date}
                    onChange={(e) =>
                        setDate(
                            e.target.value
                        )
                    }
                />

                <select
                    value={time}
                    onChange={(e) =>
                        setTime(
                            e.target.value
                        )
                    }
                >

                    <option value="">
                        Select Time
                    </option>

                    <option>
                        10:00 AM
                    </option>

                    <option>
                        11:00 AM
                    </option>

                    <option>
                        12:00 PM
                    </option>

                    <option>
                        2:00 PM
                    </option>

                </select>

                <input
                    type="text"
                    value={selectedDoctor || ""}
                    readOnly
                />

                <button
                    onClick={handleBooking}
                >
                    Confirm Booking
                </button>

            </div>

        </div>
    );
}

export default Appointments;