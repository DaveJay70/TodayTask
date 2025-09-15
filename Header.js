import React from "react";
import { Link } from "react-router-dom"

export default function Header() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container-fuild">
                <div>
                    <Link to="/login" className="btn btn-outline-light mx-2 btn-sm">Login</Link>
                    <Link to="/register" className="btn btn-outline-light mx-2 btn-sm">Register</Link>
                    <Link to="/" className="btn btn-outline-light btn-sm mx-2">Dashboard</Link>
                    <Link to="/post" className="btn btn-outline-light btn-sm mx-2">Post</Link>
                </div>
            </div>
        </nav>
    )
}