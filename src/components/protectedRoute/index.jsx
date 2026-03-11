import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { useEffect } from 'react';

const ProtectedRoute = ({ Component }) => {

    const navigate = useNavigate();
    const token = Cookies.get("myToken");

    useEffect(() => {
        if (token === undefined) {
            navigate("/login");
        }
    }, []);

    return (
        <Component />
    )
}

export default ProtectedRoute;