import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import './index.css';

//----------------------------- UI static data -----------------------------------------------------
// Static datas are always created outside the component to avoide re-rendering and re-loading.

const employmentArray = [
    {
        id: "FULLTIME",
        title: "Full time"
    },
    {
        id: "PARTTIME",
        title: "Part time"
    },
    {
        id: "FREELANCE",
        title: "Freelance"
    },
    {
        id: "INTERNSHIP",
        title: "Internship"
    }
];

const salaryArray = [
    {
        id: "1000000",
        title: "10LPA And Above"
    },
    {
        id: "2000000",
        title: "20LPA And Above"
    },
    {
        id: "3000000",
        title: "30LPA And Above"
    },
    {
        id: "4000000",
        title: "40LPA And Above"
    },
];

//----------------------------- Fetch profile API to excess data -----------------------------------------
const FilterSection = ({onChangeEmploymentType, onChangeSalary}) => {

    const [allValues, setValues] = useState({
        profile: {}
    });

    const token = Cookies.get("myToken");

    useEffect(() => {

        const fetchProfile = async () => {

            const api = "https://apis.ccbp.in/profile";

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
                    setValues({ ...allValues, profile: data.profile_details })
                }

            } catch (error) {
                console.log(error);
            }
        }
        fetchProfile();
    }, []);

//----------------------------- Profile card UI -----------------------------------------------------

    const displayProfile = () => (
        <div className='my-profilecard p-2 text-white'>
            <img className='profile-image' src={allValues.profile.profile_image_url} />
            <h5>{allValues.profile.name}</h5>
            <p>{allValues.profile.short_bio}</p>
        </div>
    )

//----------------------------- Employment types UI ----------------------------------------------------
    const displayEmploymentFilter = () => {

        const changeType = (e)=>{
            onChangeEmploymentType(e.target.value, e.target.checked);
        }

        return (
            <ul className="empTypes">
                {
                    employmentArray.map(each => (
                        <li key={each.id}>
                            <input onChange={changeType} className='mr-3' type="checkbox" value={each.id} id={each.id} />
                            <label htmlFor={each.id}>{each.title}</label>
                        </li>
                    )
                    )
                }
            </ul>
        )
    }

//----------------------------- Salary range UI ----------------------------------------------------
    const displaySalaryFilter = () => {
        return (
            <ul className="salaryList" >
                {
                    salaryArray.map(each => (
                        <li key={each.id}>
                            <input onChange={onChangeSalary} name='salary' className='mr-3' type="radio" value={each.id} id={each.id} />
                            <label htmlFor={each.id}>{each.title}</label>
                        </li>
                    )
                    )
                }
            </ul>
        )
    }

//------------- FilterSection UI intigrated with Profile, Employment type and salary filter ---------
    return (

        <div className='p-3 mt-2'>

            {displayProfile()}
            <hr />
            <h4 className='text-white'>Type of Employmenyt</h4>
            {displayEmploymentFilter()}
            <hr />
            <h4 className='text-white'>Salary Range</h4>
            {displaySalaryFilter()}

        </div>
    )
}

export default FilterSection;