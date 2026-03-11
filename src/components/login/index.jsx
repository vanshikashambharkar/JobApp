import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import './index.css';

const Login = () => {

    const navigate = useNavigate();
    const token = Cookies.get("myToken");

    useEffect(() => {
        if (token !== undefined) {
            navigate("/");
        }
    }, []);

    const [allValues, setValues] = useState({
        username: "",
        password: "",
        errorMsg: ""
    });

//------------------------------ Submit button funtion for Login --------------------------------
    const onSubmitUser = async (e) => {
        e.preventDefault();

        const api = "https://apis.ccbp.in/login";

        //---------------------- customized username and password --------------------------------
        let temproryUsername;
        let temproryPassword;

        if (allValues.username === "vanshika" && allValues.password === "vanshika@2025") {
            temproryUsername = "rahul";
            temproryPassword = "rahul@2021";
        }
        if (temproryUsername === undefined || temproryPassword === undefined) {
            setValues({ ...allValues, errorMsg: "Invalid username or password. Please provide right credentials."});
            return;
        }

        const userDetails = {
            username: temproryUsername,
            password: temproryPassword
        };

        const options = {
            method: "POST",
            body: JSON.stringify(userDetails)
        };

        try {
            const response = await fetch(api, options);
            const data = await response.json();

            if (response.ok) {
                Cookies.set("myToken", data.jwt_token);
                setValues({ ...allValues, errorMsg: "" });
                navigate("/");
            }
            else {
                setValues({ ...allValues, errorMsg: data.error_msg });
            }
        } catch (error) {
            console.log(error);
        }
    }

//-------------------------------------------- Login page UI --------------------------------------------

    return (

        <div className='login-containar'>

            <form onSubmit={onSubmitUser} className='form-container shadow p-5 bg-transparent text-light'>
                <div className="form-group">
                    <label htmlFor="exampleInputEmail1">Username</label>
                    <input onChange={(e) => setValues({ ...allValues, username: e.target.value })} type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                    <small id="emailHelp" className="form-text text-muted">We'll never share your Username with anyone else.</small>
                </div>

                <div className="form-group">
                    <label htmlFor="exampleInputPassword1">Password</label>
                    <input onChange={(e) => setValues({ ...allValues, password: e.target.value })} type="password" className="form-control" id="exampleInputPassword1" />
                </div>

                <div className='button-wrapper'>
                    <button type="submit" className="custom-btn">
                        <span className='top'>Submit</span>
                    </button>
                </div>

                <br /> <br />
                <b className='text-danger'>{allValues.errorMsg}</b>
            </form>

        </div>
    );
}

export default Login;