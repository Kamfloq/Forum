import { Navigate, useOutletContext } from "react-router-dom";

function ProtectedRoute({ children }) {
    const { currentUser } = useOutletContext();
    if (!currentUser) {
        return <Navigate to="/login" />;
    }
    return children;
}
export default ProtectedRoute;