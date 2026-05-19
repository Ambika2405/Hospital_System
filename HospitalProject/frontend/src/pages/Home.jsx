import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

function Home() {

    const navigate = useNavigate();

    const handleBookAppointment = () => {

        const isLoggedIn =
            localStorage.getItem("isLoggedIn");

        if (!isLoggedIn) {

            navigate("/login");

        } else {

            navigate("/appointments");
        }
    };

    return (

        <>

            <Navbar />

            <div className="hero">

                <div className="hero-left">

                    <h1>
                        Your Health, Our Priority
                    </h1>

                    <p>
                        Book appointments and track
                        queues in real-time.
                    </p>

                    <button
                        onClick={
                            handleBookAppointment
                        }
                    >
                        Book Appointment
                    </button>

                </div>

                <div className="hero-right">

                    <img
                        src="https://images.unsplash.com/photo-1576765608866-5b51046452be"
                        alt="hospital"
                    />

                </div>

            </div>

        </>
    );
}

export default Home;