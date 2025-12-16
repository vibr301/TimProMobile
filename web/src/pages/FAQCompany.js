import React, { useState } from 'react';
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import FormFAQCompany from "../Components/FAQ/FormFAQCompany";
import Footer from "../Components/Footer";

const FAQCompany = () => {
    return (
        <div className="relative">
            {/* Image en arrière-plan */}
            <img
                className="absolute top-0 left-0 w-full h-full object-cover -z-10"
                src="/assets/img/4907157.jpg"
                alt="fond"
            />

            {/* Header Section */}
            <div className="p-4">
                <Header />
            </div>

            {/* FormFAQ Section */}
            <div className="p-4">
                <FormFAQCompany />
            </div>

            {/* Footer Section */}
            <div className="p-4">
                <Footer />
            </div>
        </div>
    );
};



export default FAQCompany;