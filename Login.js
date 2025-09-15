import { React, useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";

import api from "../Api/Axios";
export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  

    const handleSubmit = async (e) => {
        const formdata = new FormData();
        formdata.append("action", "Login");
        formdata.append("app_token", 123);
        formdata.append("type", "email");
        formdata.append("email", "admin@gmail.com");
        formdata.append("password", 123);
        formdata.append("device_type", "a");

        e.preventDefault();
        try {
            const res = await axios.post("http://173.255.254.63/demo_api/", formdata);
            alert("Login Successfully");
            console.log("Login Successfully ", res.data);
            setEmail("");
            setPassword("");
        } catch (err) {
            console.error("Error in Login :- ", err);
        }
    };

    return (
        <div className="d-flex justify-content-center align-item-center vh-100 bg-light ms-5" >
            <div className="col-md-6 ">
                <div className="card p-4 shadow-lg border-0 rounded-4">
                    <h2 className="text-center">Login</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Email</label>
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-control rounded-pill"
                                placeholder="Enter Email" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="form-control rounded-pill"
                                placeholder="Enter Password" />
                        </div>
                        <button type="submit" className="btn btn-outline-primary w-100">Login</button>
                    </form>
                </div>
            </div>
        </div >
    )
}
