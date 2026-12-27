import {Navigate} from 'react-router-dom';export default function ProtectedRoute({children}){return localStorage.getItem('eloria-login')?<>{children}</>:<Navigate to="/login" replace/>}
