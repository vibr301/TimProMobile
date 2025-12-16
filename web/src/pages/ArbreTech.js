import React, { useState } from 'react';
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import FormArbreTech from "../Components/FAQ/FormArbreTech";
import Footer from "../Components/Footer";

const ArbreTech = () => {
    return (
        <div className="relative">
            
            {/* Header Section */}
            <div className="p-4">
                <Header />
            </div>

            {/* FormFAQ Section */}
            <div className="p-4">
                <FormArbreTech />
            </div>

            {/* Footer Section */}
            <div className="p-4">
                <Footer />
            </div>
        </div>
    );
};



export default ArbreTech;