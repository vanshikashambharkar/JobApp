import Header from '../header';
import { Link } from 'react-router-dom';
import './index.css';

//---------------------- Home page UI with Navebar intigrated ------------------------------

const Home = () => {

    return (

        <>
            <Header />
            <div className="w-100 d-flex flex-column justify-content-center p-3 home-page">

                <div className="home-content text-white">

                    <h1>Find The Jobs That Fits Your Life</h1>

                    <p>Millions of people are searching for jobs, salary informantion, company reviews. Find the job that fits your abilities and potential.</p>

                    <Link to="/jobs" className="find-btn">Find Jobs</Link>
                </div>

            </div>
        </>
    );
}

export default Home;