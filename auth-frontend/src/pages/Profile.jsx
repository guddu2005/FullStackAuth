import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AppConstraints from "../utils/constraints";
import { useNavigate } from "react-router-dom";

function Profile() {

    const BASE_URL = AppConstraints.BACKEND_URL;
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);


    const getProfile = async () => {

        try {

            const response = await axios.get(
                `${BASE_URL}/profile`,
                {
                    withCredentials: true,
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            setUser(response.data);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Unable to fetch profile"
            );

        } finally {

            setLoading(false);

        }
    };



    const logout = () => {

        localStorage.removeItem("token");

        toast.success("Logged out successfully");

        navigate("/login");

    };



    useEffect(() => {

        getProfile();

    }, []);



    if (loading) {

        return (

            <div
                className="d-flex justify-content-center align-items-center"
                style={{
                    height: "100vh"
                }}
            >

                <div className="spinner-border text-primary"></div>

            </div>

        );

    }



    return (

        <div
            className="container-fluid d-flex justify-content-center align-items-center py-5"
            style={{
                minHeight: "100vh",
                paddingTop: "80px",
                paddingBottom: "80px",
                
            }}
        >



            <div
                className="card border-0 shadow-lg"
                style={{

                    width: "700px",

                    borderRadius: "30px",

                    overflow: "hidden",

                    backdropFilter: "blur(20px)"

                }}
            >



                {/* TOP PROFILE SECTION */}

                <div
                    className="text-center text-white p-5"
                    style={{

                        background:
                            "linear-gradient(135deg,#111827,#1e40af)"

                    }}
                >



                    <div
                        className="mx-auto mb-3 d-flex justify-content-center align-items-center"
                        style={{

                            width: "130px",
                            height: "130px",
                            borderRadius: "50%",
                            background: "#fff",
                            color: "#111827",
                            fontSize: "70px",
                            boxShadow:
                                "0 15px 35px rgba(0,0,0,.3)"

                        }}
                    >

                        <i className="bi bi-person-fill"></i>

                    </div>



                    <h2 className="fw-bold">
                        Welcome, {user?.name} 👋
                    </h2>


                    <p className="opacity-75">
                        {user?.email}
                    </p>



                    {
                        user?.accountVerified ?

                            <span
                                className="badge rounded-pill bg-success px-4 py-2"
                            >

                                <i className="bi bi-shield-check me-2"></i>

                                Verified User

                            </span>


                            :

                            <span
                                className="badge rounded-pill bg-warning text-dark px-4 py-2"
                            >

                                <i className="bi bi-shield-exclamation me-2"></i>

                                Verification Pending

                            </span>

                    }


                </div>







                {/* DETAILS */}

                <div className="p-5">


                    <h4 className="fw-bold mb-4">
                        <i className="bi bi-person-lines-fill me-2"></i>
                        Profile Details
                    </h4>




                    <div className="row g-4">


                        <ProfileBox
                            icon="bi-person"
                            title="Name"
                            value={user?.name}
                        />


                        <ProfileBox
                            icon="bi-envelope"
                            title="Email"
                            value={user?.email}
                        />


                        <ProfileBox
                            icon="bi-person-badge"
                            title="Role"
                            value={user?.role || "USER"}
                        />


                        <ProfileBox
                            icon="bi-check-circle"
                            title="Status"
                            value={
                                user?.accountVerified
                                    ? "Active"
                                    : "Pending"
                            }
                        />


                    </div>






                    <div className="mt-5 d-flex gap-3">


                        {
                            !user?.accountVerified &&

                            <button
                                className="btn btn-primary flex-fill py-3 rounded-4"
                                onClick={() =>
                                    navigate("/email-verify")
                                }
                            >

                                <i className="bi bi-envelope-check me-2"></i>

                                Verify Email

                            </button>

                        }



                        <button
                            className="btn btn-danger flex-fill py-3 rounded-4"
                            onClick={logout}
                        >

                            <i className="bi bi-box-arrow-right me-2"></i>

                            Logout

                        </button>



                    </div>



                </div>


            </div>


        </div>

    );
}





function ProfileBox({ icon, title, value }) {

    return (

        <div className="col-md-6">

            <div
                className="p-4 rounded-4 shadow-sm"
                style={{

                    background: "#f8fafc",

                    transition: "0.3s",

                    cursor: "pointer"

                }}

                onMouseEnter={(e) =>
                    e.currentTarget.style.transform = "translateY(-5px)"
                }

                onMouseLeave={(e) =>
                    e.currentTarget.style.transform = "translateY(0)"
                }

            >


                <div className="text-primary fs-4">

                    <i className={`bi ${icon}`}></i>

                </div>


                <small className="text-muted">
                    {title}
                </small>


                <h6 className="fw-bold mt-2 mb-0">
                    {value}
                </h6>


            </div>

        </div>

    );

}



export default Profile;