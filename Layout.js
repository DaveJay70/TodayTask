import React from "react";
import {Outlet} from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

export default function Layout() {
    return (
        <>
            <Header />
            <main className="container my-4">
                <Outlet/>
            </main>
            <Footer />
        </>
    )
}