import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

export function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) { // since user is null during refresh call
        return <div>Loading...</div>; // TODO: spinner
    }

    if (!user) {
        return <Navigate to="/login" replace></Navigate>
    }

    return <Outlet />;
}