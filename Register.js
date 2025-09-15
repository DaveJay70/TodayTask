import React from "react";

export default function Regsiter() {
    return (
        <div className="d-flex justify-content-center align-item-center vh-100 bg-light ms-5">
            <div className="col-md-6 ">
                <div className="card p-4 shadow-lg border-0 rounded-4">
                    <h2 className="text-center">Register</h2>
                    <form>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">FirstName</label>
                            <input type="text" className="form-control rounded-pill" placeholder="Enter FirstName" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">LastName</label>
                            <input type="text" className="form-control rounded-pill" placeholder="Enter LastName" />
                        </div>
                        <div className="mb-3">
                            <label  className="form-label fw-semibold">Email</label>
                            <input type="text" className="form-control rounded-pill" placeholder="Enter Email" />
                        </div>
                        <div className="mb-3">
                            <label  className="form-label fw-semibold">Password</label>
                            <input type="password" className="form-control rounded-pill" placeholder="Enter Password" />
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">Conform Password</label>
                            <input type="password" className="form-control rounded-pill" placeholder="Enter Conform Password" />
                        </div>
                        <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 fw-semibold">Register</button>
                    </form>
                </div>
            </div>
        </div>
    )
}