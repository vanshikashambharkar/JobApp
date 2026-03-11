import './index.css';
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

// --------------- Function for to Go back -------------------------

const NotFound =()=>{

    const navigate = useNavigate();

    const onGoBack = () => {
        Cookies.remove("myToken");
        navigate("/login");
    };


//------------------------------ 404 Not Found UI ------------------------------

    return(

        <div className='not-Found'>

            <button className='Goback-btn shadow' onClick={onGoBack}>Go Back to Login</button>

        </div>
    );
}

export default NotFound;