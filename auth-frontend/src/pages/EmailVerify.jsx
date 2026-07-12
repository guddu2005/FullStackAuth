import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AppConstraints from "../utils/constraints";
import { useNavigate } from "react-router-dom";

function EmailVerify() {

    const BASE_URL = AppConstraints.BACKEND_URL;
    const navigate = useNavigate();

    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [sendingOtp, setSendingOtp] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [checkingUser, setCheckingUser] = useState(true);


    // Check account verification status
    const checkAccountStatus = async () => {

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


            if (response.data.accountVerified) {

                toast.info("Your account is already verified");

                navigate("/profile");

            }


        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message || "Unable to check account status"
            );

        } finally {
            setCheckingUser(false);
        }

    };



    // Send OTP
    const sendOtp = async () => {

        try {

            setSendingOtp(true);

            const response = await axios.post(
                `${BASE_URL}/send-otp`,
                {},
                {
                    withCredentials: true,
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );


            toast.success(
                response.data.message || "OTP sent to your email"
            );

            setOtpSent(true);


        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message || "Failed to send OTP"
            );

        } finally {
            setSendingOtp(false);
        }
    };



    // Verify OTP
    const verifyOtp = async (e) => {

        e.preventDefault();


        if (!otp) {
            toast.error("Please enter OTP");
            return;
        }


        try {

            setLoading(true);


            const response = await axios.post(
                `${BASE_URL}/verify-otp`,
                {
                    otp: otp
                },
                {
                    withCredentials: true,
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );


            toast.success(
                response.data.message || "Account verified successfully"
            );


            navigate("/profile");


        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message || "Invalid OTP"
            );

        } finally {
            setLoading(false);
        }

    };



    useEffect(() => {
        checkAccountStatus();
    }, []);



    if (checkingUser) {
        return (
            <div className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "100vh" }}
            >
                Checking account status...
            </div>
        );
    }



    return (

        <div
            className="container-fluid d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background: "#f5f5f5"
            }}
        >

            <div
                className="card shadow border-0 rounded-4 p-5"
                style={{
                    width: "400px"
                }}
            >

                <h3 className="text-center mb-4">
                    Verify Email
                </h3>


                {!otpSent ? (

                    <button
                        className="btn btn-dark w-100"
                        onClick={sendOtp}
                        disabled={sendingOtp}
                    >
                        {
                            sendingOtp
                                ? "Sending OTP..."
                                : "Send OTP"
                        }
                    </button>

                ) : (

                    <form onSubmit={verifyOtp}>

                        <label className="fw-bold mb-2">
                            Enter OTP
                        </label>


                        <input
                            type="text"
                            className="form-control mb-4"
                            placeholder="Enter 6 digit OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            maxLength="6"
                        />


                        <button
                            className="btn btn-dark w-100"
                            disabled={loading}
                        >
                            {
                                loading
                                    ? "Verifying..."
                                    : "Verify Account"
                            }

                        </button>

                    </form>

                )}

            </div>

        </div>

    );
}

export default EmailVerify;