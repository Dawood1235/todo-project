
import { Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import SPLoader from "./pages/Loader";

function PublicOnlyRoute({ children }) {
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    useEffect(() => {
        try {
            const token = localStorage.getItem("token");
            const storedUser = localStorage.getItem("user");

            if (token && storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error("Error checking authentication:", error);
            localStorage.removeItem("user");
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    if (loading) {
        return <SPLoader />;
    }

    if (user) {
        if (user.role === "admin") {
            return <Navigate to="/pages/Admin-dashboard" replace />;
        }

        return <Navigate to="/" replace />;
    }

    return children;
}

export default PublicOnlyRoute;
