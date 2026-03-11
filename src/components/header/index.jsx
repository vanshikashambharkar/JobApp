import { Link } from 'react-router-dom';
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import './index.css';

// --------------- Function for Logout -------------------------

const Header = () => {

    const navigate = useNavigate();

    const onClickLogout = () => {
        Cookies.remove("myToken");
        navigate("/login");
    };

//---------------------- Navbar UI ------------------------------

    return (

        <nav>

            <Link className='logo' to="/">🔍</Link>

            <ul className='header-ul'>
                <li><Link className='my-link-li' to="/">Home</Link></li>
                <li><Link className='my-link-li' to="/jobs">Jobs</Link></li>
            </ul>

            <div className='logout-wrapper'>
                <button className="custom-btn small" onClick={onClickLogout}>
                    <span className='top'>Logout</span>
                </button>
            </div>

        </nav>
    )
}

export default Header;