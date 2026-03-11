import { Link } from 'react-router-dom';
import './index.css';
import { FaStar, FaLocationDot, FaBriefcase } from "react-icons/fa6";


//---------------------------- Job cards UI display ---------------------------------
const DisplayJobCard = ({ eachCard }) => {

    return (

        <Link to ={`/jobs/${eachCard.id}`} style={{textDecoration:"none"}}>
            <li className='my-jobcard p-3 mb-4'>

                <div className='my-jobcard-upper'>
                    <img className='comapany-logo' src={eachCard.company_logo_url} />
                    <div className='ml-3'>
                        <h3>{eachCard.title}</h3>
                        <FaStar className='mr-2' style={{ color: "gold" }} />
                        <span>{eachCard.rating}</span>
                    </div>
                </div>

                <div className="d-flex justify-content-between">
                    <div>
                        <FaLocationDot />
                        <span className='mr-3 ml-2'>{eachCard.location}</span>

                        <FaBriefcase />
                        <span className='ml-3'>{eachCard.employment_type}</span>
                    </div>

                    <h4>{eachCard.package_per_annum}</h4>

                </div>

                <hr />

                <h4>Description</h4>
                <p>{eachCard.job_description}</p>

            </li>
        </Link>
    )
}

export default DisplayJobCard; 