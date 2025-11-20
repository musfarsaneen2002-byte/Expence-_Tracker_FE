import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import HeadingDivider from '../Components/HeadingDivider'
import JobComponent from '../Components/PackageComponent'
import { app_url, user_id } from '../Config'

import { Context } from '../App'


function Body() {

    // take token from context
    const { token } = useContext(Context)

    const [categories, setCategories] = useState([])
    const [locations, setLocations] = useState([])


    const [data, setData] = React.useState(
        {
            id: "",
            company: "",
            name: "",
            skills: "",
            year_of_experience: "",
            salary: "",
            created_by: token.token,
            description: "",
            categories: "",
            location: "",
            interview_date: "",
            logo: "",
            is_active: "0",
            is_approved: "0",
        }
    )

    const [company, setCompany] = React.useState([])

    const onChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    useEffect(() => {
        getCompanies()
        console.log(token)
        getCategory()
        getLocation()

    }, [])

    const getCategory = () => {
        axios.get(app_url + '/category/')
            .then(res => {
                setCategories(res.data)
            })
            .catch(err => {
                console.log(err)
            })
    }

    const getLocation = () => {
        axios.get(app_url + '/locations/')
            .then(res => {
                setLocations(res.data)
            })
            .catch(err => {
                console.log(err)
            })
    }


    const getCompanies = () => {

        axios.get(app_url + '/company/')
            .then(res => {

                setCompany(res.data)
                console.log("companies ", res.data)
            })
            .catch(err => {
                console.log(err)
            })
    }

    const onsubmit = () => {
        console.log("data ", data)

        let formData = new FormData();
        data.id && formData.append('id', data.id)
        formData.append('logo', document.getElementById('logo').files[0])
        formData.append('company', data.company)
        formData.append('name', data.name)
        formData.append('skills', data.skills)
        formData.append('year_of_experience', data.year_of_experience)
        formData.append('salary', data.salary)
        formData.append('created_by', data.created_by)
        formData.append('description', data.description)
        formData.append('categories', data.categories)
        formData.append('location', data.location)
        formData.append('interview_date', data.interview_date)
        formData.append('is_active', data.is_active)
        formData.append('is_approved', data.is_approved)


        axios.post(app_url + '/job/', formData)
            .then(res => {
                console.log("res ", res)
                if (res.data.Status) {
                    alert("Job Posted Successfully")
                }
                else {
                    if (res.data.Message.includes("Excepction occured JobsAPI Post 'logo' error"))
                        alert("Please upload a logo")
                    else
                        alert("Job Posting Failed : " + res.data.Message)
                    console.log("error ", res)
                }

            })
            .catch(err => {
                console.log(err)
            })
    }



    return (
        <div>
            {/*Body Content Start*/}

            <div className="contact-form-and-info">
                <div className="contact-form white-bg form-box fix pr-125 pl-125 pt-40 pb-35">

                    <h1>Post a Job</h1>


                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="name" className="block ml-20">Package Name</label>
                        <input onChange={onChange} type="text" name="name" id="name" className="pl-20" placeholder="Please enter Package Name" />
                    </div>
                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="skills" className="block ml-20">Skills</label>
                        <input onChange={onChange} type="text" name="skills" id="skills" className="pl-20" placeholder="Please enter required skills" />
                    </div>


                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="categories" className="block ml-20">Categories</label>

                        <select id="categories" name="categories" onChange={onChange} value={data.categories} >
                            <option value={''}>Category</option>
                            {categories.map((category, index) => {
                                return (<option key={index} value={category.name}>{category.name}</option>)
                            })}
                        </select>
                    </div>

                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="company" className="block ml-20">Company</label>

                        <select onChange={onChange} name="company" id="company" className="pl-20" placeholder="Please choose your company" >
                            <option value="">Please choose your company</option>
                            {company.map((item, index) => {
                                return (
                                    <option value={item.id}>{item.name}</option>
                                )
                            })}
                        </select>

                        {/* <input type="text" name="company" id="company" className="pl-20" placeholder="Please enter your company" /> */}
                    </div>

                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="year_of_experience" className="block ml-20">Total Experience</label>
                        <input onChange={onChange} type="text" name="year_of_experience" id="year_of_experience" className="pl-20" placeholder="Please enter required Total Experience" />
                    </div>


                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="salary" className="block ml-20">Salary</label>
                        <input onChange={onChange} type="text" name="salary" id="salary" className="pl-20" placeholder="Please enter salary package" />
                    </div>

                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="location" className="block ml-20">Location</label>
                        <select id='location' name="location" onChange={onChange} value={data.location} >
                            <option value={''}>All Location</option>
                            {locations.map((location, index) => {
                                return (<option key={index} value={location.name}>{location.name}</option>)
                            })}
                        </select>
                    </div>
                    <div className="col-5 pl-6 mb-15">
                        <label htmlFor="interview_date" className="block ml-20">Interview date</label>
                        <input onChange={onChange} type="date" name="interview_date" id="interview_date" className="pl-20" placeholder="Please enter interview date" />
                    </div>
                    <div className="col-5 pl-6 mb-15">
                        <label htmlFor="logo" className="block ml-20">Logo</label>
                        <input onChange={onChange} type="file" name="logo" id="logo" className="pl-20" />
                    </div>
                    <div className="col-5 pl-6 mb-15">
                        <label htmlFor="is_active" className="block ml-20">Is active</label>
                        <select value={data.is_active} onChange={onChange} name="is_active" id="is_active" className="pl-20"  >
                            <option value="1">True</option>
                            <option value="0">False</option>
                        </select>
                    </div>
                    <div className="col-10">
                        <label htmlFor="description" className="block ml-20">Description</label>
                        <textarea onChange={onChange} name="description" id="description" cols={30} rows={10} placeholder="Please enter your job description" className="mb-10" defaultValue={""} />
                    </div>
                    <div className="col-10">
                        <label htmlFor="benefits" className="block ml-20">Benefits</label>
                        <textarea onChange={onChange} name="benefits" id="benefits" cols={30} rows={10} placeholder="Please enter your job description" className="mb-10" defaultValue={""} />
                    </div>
                    <div className="col-10">
                        <label htmlFor="requirements" className="block ml-20">Details</label>
                        <textarea onChange={onChange} name="requirements" id="requirements" cols={30} rows={10} placeholder="Please enter your job description" className="mb-10" defaultValue={""} />
                    </div>
                    <div className="col-10 fix">
                        <button onClick={onsubmit} className="btn btn-primary">Post Job</button>
                    </div>
                    <p className="form-messege" />
                </div>
            </div>


            {/*End of Body Content*/}
        </div>
    )
}

function JobPosting() {
    return (<div>
        {/*Main Wrapper Start*/}
        <div className="as-mainwrapper">
            {/*Bg White Start*/}
            <div className="bg-white">
                {/* <div>Home</div>
            <button onClick={dummyLogout}>unset</button> */}
                <Header />

                {/* Body part here */}
                <Body />
                {/* Body part End Here */}


                <Footer />


            </div>
            {/*End of Bg White*/}
        </div>
        {/*End of Main Wrapper Area*/}

        {/* <LoginPopup /> */}



    </div>
    )
}

export default JobPosting