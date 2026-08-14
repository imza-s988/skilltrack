import React from "react";
import { Link } from "react-router-dom";
export default function NotFound() {
    return (
        <div>
            <h1>Page Not Found</h1>
            <p>THE PAGE THAT YOU ARE FINDING IS NOT AVAILABLE</p>
            <Link to="/login">Go back to login</Link>
        </div>
    );
}