import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import AppConstraints from "../utils/constraints";
import { useNavigate } from "react-router-dom";


function Login() {
    const BASE_URL = AppConstraints.BACKEND_URL;
    const [isCreatedAccount, setIsCreatedAccount] = useState(false);
    const navigate = useNavigate();
    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return; // Prevent double submission

        setLoading(true);

        try {
            const response = await axios.post(
                `${BASE_URL}/login`,
                loginData,
                {
                    withCredentials: true,
                }
            );

            if (response.status === 200) {
                toast.success(response.data.message || "Login Successful!");

                console.log(response.data);

                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));

                navigate("/profile");
            }
        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message || "Invalid Email or Password"
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div
            className="container-fluid"
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #111827 0%, #1f2937 50%, #374151 100%)",
            }}
        >
            <div className="row min-vh-100">
                {/* Left Side */}
                <div
                    className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center text-white p-5"
                    style={{
                        background:
                            "linear-gradient(180deg,#111827,#1f2937,#374151)",
                    }}
                >
                    <i
                        className="bi bi-shield-lock-fill"
                        style={{ fontSize: "90px", color: "#ffffff" }}
                    ></i>

                    <h1 className="display-4 fw-bold mt-4">
                        Welcome Back
                    </h1>

                    <p
                        className="lead text-center text-light mt-3"
                        style={{ maxWidth: "500px" }}
                    >
                        Secure authentication platform powered by
                        <strong> React</strong> & <strong>Spring Boot</strong>.
                        Login securely using JWT Authentication,
                        Email Verification and Password Reset.
                    </p>

                    <div className="row mt-5 w-100 text-center">
                        <div className="col">
                            <h2 className="fw-bold">10K+</h2>
                            <p className="text-secondary">Users</p>
                        </div>

                        <div className="col">
                            <h2 className="fw-bold">99.9%</h2>
                            <p className="text-secondary">Secure</p>
                        </div>

                        <div className="col">
                            <h2 className="fw-bold">24/7</h2>
                            <p className="text-secondary">Availability</p>
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className="col-lg-6 d-flex justify-content-center align-items-center">
                    <div
                        className="card border-0 shadow-lg rounded-4"
                        style={{
                            width: "430px",
                            background: "#ffffff",
                        }}
                    >
                        <div className="card-body p-5">
                            {/* Logo */}
                            <div className="text-center mb-4">
                                <div
                                    className="rounded-circle d-flex justify-content-center align-items-center mx-auto"
                                    style={{
                                        width: "80px",
                                        height: "80px",
                                        background: "#111827",
                                        color: "#fff",
                                    }}
                                >
                                    <i className="bi bi-person-fill fs-1"></i>
                                </div>

                                <h2 className="fw-bold mt-3 text-dark">
                                    Sign In
                                </h2>

                                <p className="text-secondary">
                                    Login to continue to your account
                                </p>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Email Address
                                    </label>

                                    <div className="input-group">
                                        <span
                                            className="input-group-text"
                                            style={{ background: "#F3F4F6" }}
                                        >
                                            <i className="bi bi-envelope-fill text-secondary"></i>
                                        </span>

                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={loginData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Password
                                    </label>

                                    <div className="input-group">
                                        <span
                                            className="input-group-text"
                                            style={{ background: "#F3F4F6" }}
                                        >
                                            <i className="bi bi-lock-fill text-secondary"></i>
                                        </span>

                                        <input
                                            type="password"
                                            name="password"
                                            className="form-control"
                                            placeholder="Enter your password"
                                            value={loginData.password}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <div className="form-check">
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            id="remember"
                                        />

                                        <label
                                            className="form-check-label"
                                            htmlFor="remember"
                                        >
                                            Remember Me
                                        </label>
                                    </div>

                                    <Link
                                        to="/reset-password"
                                        className="text-decoration-none"
                                        style={{ color: "#111827" }}
                                    >
                                        Forgot Password?
                                    </Link>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn w-100 text-white"
                                    style={{
                                        background: "#111827",
                                        padding: "12px",
                                        fontWeight: "600",
                                    }}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Logging In...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-box-arrow-in-right me-2"></i>
                                            Login
                                        </>
                                    )}
                                </button>
                            </form>

                            <div className="text-center my-4 text-secondary">
                                OR
                            </div>

                            <button className="btn btn-outline-dark w-100 mb-3">
                                <i className="bi bi-google me-2"></i>
                                Continue with Google
                            </button>

                            <hr />

                            <p className="text-center mb-0">
                                Don't have an account?{" "}
                                <Link
                                    to="/signup"
                                    className="fw-bold text-decoration-none"
                                    style={{ color: "#111827" }}
                                >
                                    Create Account
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;