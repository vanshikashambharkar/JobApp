import { FaStar, FaLocationDot, FaBriefcase } from "react-icons/fa6";
import './index.css';

//---------------------------- Job cards UI display ---------------------------------
const SimilarJobsCards = ({ eachJobCard }) => {

    return (

        
        <li className='my-jobcard similar-job-card p-3 mb-4'>

            <div className='my-jobcard-upper'>
                <img className='comapany-logo mr-3' src={eachJobCard.company_logo_url} />
                <div>
                    <h3>{eachJobCard.title}</h3>
                    <FaStar className='mr-2' style={{ color: "gold" }} />
                    <span>{eachJobCard.rating}</span>
                </div>
            </div>

            <h4>Description</h4>
            <p>{eachJobCard.job_description}</p>

            <div className="d-flex">
                <div>
                    <FaLocationDot />
                    <span className='mr-3 ml-2'>{eachJobCard.location}</span>

                    <FaBriefcase />
                    <span className='ml-3'>{eachJobCard.employment_type}</span>
                </div>
            </div>
            
        </li>
    )
}

export default SimilarJobsCards; 