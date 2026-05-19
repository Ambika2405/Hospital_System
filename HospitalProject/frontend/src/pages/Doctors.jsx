import { useNavigate } from "react-router-dom";

function Doctors() {

    const navigate = useNavigate();

    const doctors = [

        {
            id: 1,
            name: "Dr. Sharma",
            specialization: "Cardiologist",
            experience: "10 Years",
            image:
                "https://randomuser.me/api/portraits/men/32.jpg"
        },

        {
            id: 2,
            name: "Dr. Priya",
            specialization: "Dermatologist",
            experience: "7 Years",
            image:
                "https://randomuser.me/api/portraits/women/44.jpg"
        },

        {
            id: 3,
            name: "Dr. Ramesh",
            specialization: "Neurologist",
            experience: "12 Years",
            image:
                "https://randomuser.me/api/portraits/men/67.jpg"
        },

        {
            id: 4,
            name: "Dr. Sneha",
            specialization: "Pediatrician",
            experience: "5 Years",
            image:
                "https://randomuser.me/api/portraits/women/68.jpg"
        }
    ];

    const handleBook = (doctor) => {

        const isLoggedIn =
            localStorage.getItem("isLoggedIn");

        if (!isLoggedIn) {

            navigate("/login");

            return;
        }

        localStorage.setItem(
            "selectedDoctor",
            doctor
        );

        navigate("/appointments");
    };

    return (

        <div className="doctors-page">

            <div className="doctors-header">

                <h1>
                    Our Doctors
                </h1>

                <p>
                    Experienced healthcare specialists
                </p>

            </div>

            <div className="doctors-grid">

                {
                    doctors.map((doctor) => (

                        <div
                            key={doctor.id}
                            className="doctor-profile-card"
                        >

                            <img
                                src={doctor.image}
                                alt={doctor.name}
                            />

                            <h2>
                                {doctor.name}
                            </h2>

                            <p>
                                {doctor.specialization}
                            </p>

                            <span>
                                {doctor.experience}
                            </span>

                            <button
                                onClick={() =>
                                    handleBook(
                                        doctor.name
                                    )
                                }
                            >
                                Book Appointment
                            </button>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default Doctors;