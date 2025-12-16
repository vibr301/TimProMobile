import React, { useState } from 'react';
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import FormArbreCompany from "../Components/FAQ/FormArbreCompany";
import Footer from "../Components/Footer";

const ArbreCompany = () => {
    return (
        <div className="relative">

            {/* Header Section */}
            <div className="p-4">
                <Header />
            </div>

            {/* FormFAQ Section */}
            <div className="p-4">
                <FormArbreCompany />
            </div>

            {/* Footer Section */}
            <div className="p-4">
                <Footer />
            </div>
        </div>
    );
};



export default ArbreCompany;