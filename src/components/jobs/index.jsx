import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import Header from '../header';
import DisplayJobCard from '../displayJobCard';
import FilterSection from '../filterSection';
import NoDatafound from '../../assets/no_data_found.png';
import './index.css';

const Jobs = () => {

    const [allValues, setValues] = useState({
        userArray: [],
        employmentType: [],
        salary: "",
        userInputSearch: ""
    });

//---------------------- Fetch Job API to excess data and to intialize filter values. ----------------    
    useEffect(() => {

        const fetchJobData = async () => {

            const token = Cookies.get("myToken");

            const { employmentType, salary, userInputSearch } = allValues;
            const api = `https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${salary}&search=${userInputSearch}`;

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
                    setValues({ ...allValues, userArray: data.jobs });
                }
                else {

                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchJobData();
    }, [allValues.userInputSearch, allValues.employmentType, allValues.salary]);

//----------------------------- Search bar filter ----------------------------------------------------
    const onChangeUserInput = (e) => {

        if (e.key === "Enter") {
            setValues({ ...allValues, userInputSearch: e.target.value });
        }
    }
//----------------------------- Employment Types filter ----------------------------------------------
    const onChangeEmploymentType = (value, isChecked) => {
        if (isChecked) {
            //add in array
            setValues({ ...allValues, employmentType: [...allValues.employmentType, value] });
        }
        else {
            //remove from array
            setValues({ ...allValues, employmentType: allValues.employmentType.filter(each => each !== value) });
        }
    }

//----------------------------- Salary Radio filter --------------------------------------------------
    const onChangeSalary = (e) => {
        setValues({ ...allValues, salary: e.target.value });
    }

//----------------------------- Job card diplay and NoJobsFound --------------------------------------

    let content;

    if (allValues.userArray.length === 0) {
        content = <img src={NoDatafound} alt='No job found'/>;
    } 
    else {
        content = allValues.userArray.map(each => (<DisplayJobCard key={each.id} eachCard={each} />));
    }

//---------------------- Job UI display with FilterSection and DisplayJobCards intigrated ------------

    return (

        <>
            <Header />

            <div className='job-body'>

                <div className='container'>
                    <div className='row'>
                        <div className='col-12 col-md-4 mb-4'>
                            <FilterSection onChangeEmploymentType={onChangeEmploymentType} onChangeSalary={onChangeSalary} />
                        </div>
                        <div className='col-12 col-md-8'>
                            <input onKeyUp={onChangeUserInput} placeholder='Search the Job you looking for...' type="search" className='form-control search-input mt-4' />
                            <ul className='p-3 mt-2'>
                                {content}
                            </ul>
                        </div>
                    </div>
                </div>

            </div>

        </>

    );
}

export default Jobs;