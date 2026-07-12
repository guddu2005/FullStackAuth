import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import AppConstraints from "../utils/constraints";
import { useNavigate } from "react-router-dom";

function Signup() {
    const BASE_URL = AppConstraints.BACKEND_URL;
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });


    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (user.password !== user.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                `${BASE_URL}/signup`,
                {
                    name: user.name,
                    email: user.email,
                    password: user.password,
                }
            );

            // Show success only if the request succeeds
            toast.success(response.data.message || "Account Created Successfully!");

            // navigate("/email-verify");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Registration Failed"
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
                    "linear-gradient(135deg,#111827,#1f2937,#374151)",
            }}
        >
            <div className="row min-vh-100">

                {/* Left Side */}

                <div
                    className="col-lg-6 d-none d-lg-flex flex-column justify-content-center align-items-center text-white p-5"
                >
                    <i
                        className="bi bi-person-plus-fill"
                        style={{ fontSize: "90px" }}
                    ></i>

                    <h1 className="display-4 fw-bold mt-4">
                        Join Authify
                    </h1>

                    <p
                        className="lead text-center text-light mt-3"
                        style={{ maxWidth: "500px" }}
                    >
                        Create your account and experience secure
                        authentication powered by React & Spring Boot.
                    </p>

                    <div className="row text-center w-100 mt-5">
                        <div className="col">
                            <h2>Secure</h2>
                            <small className="text-secondary">
                                JWT Authentication
                            </small>
                        </div>

                        <div className="col">
                            <h2>Email</h2>
                            <small className="text-secondary">
                                Verification
                            </small>
                        </div>

                        <div className="col">
                            <h2>Fast</h2>
                            <small className="text-secondary">
                                Registration
                            </small>
                        </div>
                    </div>
                </div>

                {/* Right Side */}

                <div className="col-lg-6 d-flex justify-content-center align-items-center">

                    <div
                        className="card border-0 shadow-lg rounded-4"
                        style={{
                            width: "450px",
                            background: "#fff",
                        }}
                    >
                        <div className="card-body p-5">

                            <div className="text-center mb-4">

                                <div
                                    className="rounded-circle bg-dark text-white mx-auto d-flex justify-content-center align-items-center"
                                    style={{
                                        width: "80px",
                                        height: "80px",
                                    }}
                                >
                                    <i className="bi bi-person-plus-fill fs-1"></i>
                                </div>

                                <h2 className="fw-bold mt-3">
                                    Create Account
                                </h2>

                                <p className="text-secondary">
                                    Register to continue
                                </p>

                            </div>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="fw-semibold">
                                        Full Name
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text bg-light">
                                            <i className="bi bi-person-fill"></i>
                                        </span>

                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control"
                                            placeholder="Enter your name"
                                            value={user.name}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                </div>

                                <div className="mb-3">

                                    <label className="fw-semibold">
                                        Email
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text bg-light">
                                            <i className="bi bi-envelope-fill"></i>
                                        </span>

                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="Enter email"
                                            value={user.email}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                </div>

                                <div className="mb-3">

                                    <label className="fw-semibold">
                                        Password
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text bg-light">
                                            <i className="bi bi-lock-fill"></i>
                                        </span>

                                        <input
                                            type="password"
                                            name="password"
                                            className="form-control"
                                            placeholder="Create password"
                                            value={user.password}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                </div>

                                <div className="mb-3">

                                    <label className="fw-semibold">
                                        Confirm Password
                                    </label>

                                    <div className="input-group">

                                        <span className="input-group-text bg-light">
                                            <i className="bi bi-shield-lock-fill"></i>
                                        </span>

                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            className="form-control"
                                            placeholder="Confirm password"
                                            value={user.confirmPassword}
                                            onChange={handleChange}
                                            required
                                        />

                                    </div>

                                </div>

                                <div className="form-check mb-4">

                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        required
                                        id="terms"
                                    />

                                    <label
                                        className="form-check-label"
                                        htmlFor="terms"
                                    >
                                        I agree to the Terms & Conditions
                                    </label>

                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn btn-dark w-100 py-2"
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Creating Account...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-person-plus-fill me-2"></i>
                                            Sign Up
                                        </>
                                    )}
                                </button>

                            </form>

                            <hr />

                            <div className="text-center">

                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="fw-bold text-decoration-none text-dark"
                                >
                                    Login
                                </Link>

                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Signup;