import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
export function ProtectedRoute() { const { authenticated } = useAuth(); const location = useLocation(); return authenticated ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace /> }
