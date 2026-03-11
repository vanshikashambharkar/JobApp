import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import Header from '../header';
import './index.css';
import { FaStar, FaLocationDot, FaBriefcase } from "react-icons/fa6";
import SimilarJobsCards from '../similarJobs';

const JobDetailes = () => {

    const { id } = useParams();

    const [allValues, setValues] = useState({
        job_details: {},
        skills: [],
        life_at_company: {},
        similar_jobs: []
    });

//---------------------- Fetch Job deatils API to excess data and create UI ------------------  
    useEffect(() => {

        const fetchJobData = async () => {

            const token = Cookies.get("myToken");

            const api = `https://apis.ccbp.in/jobs/${id}`;

            const options = {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

            try {
                const response = await fetch(api, options);
                const data = await response.json();

                if (response.ok) {
                    setValues({...allValues, job_details: data.job_details,
                                             skills: data.job_details.skills,
                                             life_at_company: data.job_details.life_at_company,
                                             similar_jobs: data.similar_jobs
                    });
                }
            } 
            catch (error) {
                console.log(error);
            }
        }
        fetchJobData();
    }, [id]);

//---------------------- Job-details UI display with similar job cards intigrated ------------
    const { job_details, skills, life_at_company, similar_jobs } = allValues;

    return (

        <>
            <Header />
            <div className='job-body'>

                <div className='container p-4'>

                    <li className='my-jobcard p-3 mb-4'>

                        <div className='my-jobcard-upper'>
                            <img className='comapany-logo' src={job_details.company_logo_url} />
                            <div className='ml-3'>
                                <h3>{job_details.title}</h3>
                                <FaStar className='mr-2' style={{ color: "gold" }} />
                                <span>{job_details.rating}</span>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between">
                            <div>
                                <FaLocationDot />
                                <span className='mr-3 ml-2'>{job_details.location}</span>

                                <FaBriefcase />
                                <span className='ml-3'>{job_details.employment_type}</span>
                            </div>
                            <h4>{job_details.package_per_annum}</h4>
                        </div>

                        <hr />

                        <div className="d-flex justify-content-between">
                            <h4>Description</h4>
                            <a href={job_details.company_website_url}></a>
                        </div>
                        <p>{job_details.job_description}</p>

                        <br />

                        <h4>Skills</h4>
                        <ul className="skills-list">
                            {skills.map(eachSkill => (
                                <li key={eachSkill.name} className="skill-item">
                                    <img src={eachSkill.image_url} className="skill-icon mr-3" />
                                    <p className='mt-3'>{eachSkill.name}</p>
                                </li>
                            ))}
                        </ul>

                        <br />

                        <h4>Life at Company</h4>
                        <div className="life-at-company d-flex">
                            <p className='mr-5'>{life_at_company.description}</p>
                            <img className='life-at-company-image' src={life_at_company.image_url} />
                        </div>

                    </li>

                    <h3 className="text-white mt-5 mb-3">Similar Jobs</h3>

                    <ul className="similar-jobs-container">
                        {
                            allValues.similar_jobs.map(eachJob => <SimilarJobsCards key={eachJob.id} eachJobCard={eachJob} />)
                        }
                    </ul>
                </div>
                
            </div>
        </>
    )
}

export default JobDetailes;