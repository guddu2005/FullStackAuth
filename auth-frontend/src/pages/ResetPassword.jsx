import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import AppConstraints from "../utils/constraints";

function ResetPassword() {

    const BASE_URL = AppConstraints.BACKEND_URL;
    const navigate = useNavigate();


    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [otpSent, setOtpSent] = useState(false);

    const [sendingOtp, setSendingOtp] = useState(false);
    const [loading, setLoading] = useState(false);



    // Send OTP
    const sendOtp = async () => {

        if (!email) {
            toast.error("Enter your email");
            return;
        }
        try {
            setSendingOtp(true);
            const response = await axios.post(
                `${BASE_URL}/send-reset-otp?email=${email}`,
                {},
                {
                    withCredentials: true
                }
            );
            toast.success(
                response.data.message || "OTP sent successfully"
            );
            setOtpSent(true);
        } catch (error) {
            console.log(error);
            toast.error(
                error.response?.data?.message ||
                "Unable to send OTP"
            );
        } finally {
            setSendingOtp(false);
        }
    };




    // Reset Password
    const resetPassword = async (e) => {

        e.preventDefault();


        if (!otp || !newPassword) {

            toast.error("Enter OTP and new password");
            return;

        }


        try {

            setLoading(true);


            const response = await axios.post(
                `${BASE_URL}/reset-password`,
                {
                    email,
                    otp,
                    password: newPassword
                },
                {
                    withCredentials: true
                }
            );



            toast.success(
                response.data.message ||
                "Password updated successfully"
            );


            setTimeout(() => {

                navigate("/login");

            }, 1500);



        } catch (error) {

            console.log(error);


            toast.error(
                error.response?.data?.message ||
                "Invalid OTP"
            );


        } finally {

            setLoading(false);

        }


    };





    return (

        <div
            className="container-fluid d-flex justify-content-center align-items-center py-5"
            style={{

                minHeight: "100vh",

                background:
                    "linear-gradient(135deg,#000000,#374151,#ffffff)"

            }}
        >


            <div
                className="card shadow-lg border-0 rounded-5 p-5"
                style={{
                    width: "420px"
                }}
            >


                <div className="text-center mb-4">


                    <div
                        className="rounded-circle mx-auto d-flex justify-content-center align-items-center"
                        style={{
                            width: "90px",
                            height: "90px",
                            background: "#111827",
                            color: "#fff",
                            fontSize: "40px"
                        }}
                    >

                        <i className="bi bi-lock"></i>

                    </div>


                    <h2 className="fw-bold mt-3">
                        Reset Password
                    </h2>


                    <p className="text-muted">
                        Verify email to change your password
                    </p>


                </div>





                {
                    !otpSent ?


                        (

                            <>

                                <label className="fw-bold">
                                    Email Address
                                </label>


                                <input

                                    type="email"

                                    className="form-control mt-2 mb-4"

                                    placeholder="Enter registered email"

                                    value={email}

                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }

                                />



                                <button

                                    className="btn btn-dark w-100 py-3 rounded-4"

                                    onClick={sendOtp}

                                    disabled={sendingOtp}

                                >

                                    {
                                        sendingOtp
                                            ?
                                            "Sending OTP..."
                                            :
                                            "Send OTP"
                                    }


                                </button>


                            </>


                        )


                        :


                        (

                            <form onSubmit={resetPassword}>


                                <label className="fw-bold">
                                    Email
                                </label>


                                <input

                                    className="form-control mb-3 mt-2"

                                    value={email}

                                    readOnly

                                />




                                <label className="fw-bold">
                                    Enter OTP
                                </label>


                                <input

                                    type="text"

                                    className="form-control mb-3 mt-2"

                                    placeholder="Enter 6 digit OTP"

                                    value={otp}

                                    maxLength="6"

                                    onChange={(e) =>
                                        setOtp(e.target.value)
                                    }

                                />




                                <label className="fw-bold">
                                    New Password
                                </label>


                                <input

                                    type="password"

                                    className="form-control mt-2 mb-4"

                                    placeholder="Enter new password"

                                    value={newPassword}

                                    onChange={(e) =>
                                        setNewPassword(e.target.value)
                                    }

                                />




                                <button

                                    className="btn btn-dark w-100 py-3 rounded-4"

                                    disabled={loading}

                                >

                                    {
                                        loading
                                            ?
                                            "Updating..."
                                            :
                                            "Reset Password"
                                    }


                                </button>


                            </form>


                        )

                }




                <button

                    className="btn btn-outline-dark w-100 mt-3 rounded-4"

                    onClick={() =>
                        navigate("/login")
                    }

                >

                    Back To Login

                </button>



            </div>


        </div>

    );
}


export default ResetPassword;