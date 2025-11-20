import axios from 'axios';
import React from 'react'
import { Redirect, useHistory, useParams } from 'react-router-dom';
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import { app_url, user_id } from '../Config'

function Body() {
    const history = useHistory();

    const { id, application } = useParams()



    const [data, setData] = React.useState({

        // for job application start
        name: "",
        age: "",
        gender: "",
        status: "applied",
        address: "",
        place: "",
        contact_no: "",
        skill: "",
        highest_qualification: "",
        passout_year: "",
        year_of_experience: "",
        cv: "",
        jobs: id,
        // for job application end

        // for event application start
        event: id,
        status_message: "",
        is_paid: "0",
        // for event application end


        user: user_id,

    })

    const onChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const onSubmit = (e) => {
        e.preventDefault()
        console.log(data)

        var formData = new FormData();

        if (application == 'job') {
            // for job application start
            formData.append('name', data.name);
            formData.append('age', data.age);
            formData.append('gender', data.gender);
            formData.append('status', "applied");
            formData.append('address', data.address);
            formData.append('place', data.place);
            formData.append('contact_no', data.contact_no);
            formData.append('skill', data.skill);
            formData.append('highest_qualification', data.highest_qualification);
            formData.append('passout_year', data.passout_year);
            formData.append('year_of_experience', data.year_of_experience);
            formData.append('cv', document.getElementById('cv').files[0])
            formData.append('jobs', data.jobs);
            formData.append('user', data.user);
            // for job application end
        }
        else {
            // for event application start
            formData.append('event', data.event);
            formData.append('status', "recieved");
            formData.append('status_message', data.status_message);
            formData.append('is_paid', data.is_paid);
            formData.append('user', data.user);
            // for event application end
        }
        let path = application == 'job' ? '/job-application/' : '/event-application/'

        axios.post(app_url + path, formData)
            .then(res => {
                console.log(res)

                if (res.data.Status) {
                    alert("Application submitted")
                    history.push("/home")
                }
                else {
                    console.log(res.data)
                    alert(res.data.Message)
                }
            }
            )
            .catch(err => {
                console.log(err)
            }
            )


    }

    if (id == null | application == null | application == "" | id == "") {
        alert("Something went wrong")
        history.goBack()
        // history.push("/home");
        // return <Redirect to="/home" />
    }
    else {

        return (
            <div>

                <div className="contact-form-and-info">
                    <div className="contact-form white-bg form-box fix pr-125 pl-125 pt-40 pb-35">
                        <h1>{application.toUpperCase()} Application -</h1>
                        {/* <h1>userid : {data.user}  - {user_id}, {application} : {data.jobs}</h1> */}

                        {application == 'job' ? <>
                            {/* job Application begins */}

                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="name" className="block ml-20">name</label>
                                <input type="text" name="name" id="name" onChange={onChange} value={data.name} className="pl-20" placeholder="Please enter your name" />
                            </div>
                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="age" className="block ml-20">age</label>
                                <input type="text" name="age" id="age" onChange={onChange} value={data.age} className="pl-20" placeholder="Please enter your age" />
                            </div>
                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor='gender' className='block ml-20'>Gender</label>
                                <select onChange={onChange} value={data.gender} name="gender" id="gender" className="pl-20"  >
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="contact_no" className="block ml-20">contact_no</label>
                                <input type="text" name="contact_no" id="contact_no" onChange={onChange} value={data.contact_no} className="pl-20" placeholder="Please enter your contact_no" />
                            </div>
                            <div className="col-10 pr-6 mb-15">
                                <label htmlFor="address" className="block ml-20">address</label>
                                <input type="text" name="address" id="address" onChange={onChange} value={data.address} className="pl-20" placeholder="Please enter your address" />
                            </div>
                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="place" className="block ml-20">place</label>
                                <input type="text" name="place" id="place" onChange={onChange} value={data.place} className="pl-20" placeholder="Please enter your place" />
                            </div>

                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="skill" className="block ml-20">skill</label>
                                <input type="text" name="skill" id="skill" onChange={onChange} value={data.skill} className="pl-20" placeholder="Please enter your skill" />
                            </div>
                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="highest_qualification" className="block ml-20">highest_qualification</label>
                                <input type="text" name="highest_qualification" id="highest_qualification" onChange={onChange} value={data.highest_qualification} className="pl-20" placeholder="Please enter your highest_qualification" />
                            </div>
                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="passout_year" className="block ml-20">passout_year</label>
                                <input type="text" name="passout_year" id="passout_year" onChange={onChange} value={data.passout_year} className="pl-20" placeholder="Please enter your passout_year" />
                            </div>
                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="year_of_experience" className="block ml-20">year_of_experience</label>
                                <input type="text" name="year_of_experience" id="year_of_experience" onChange={onChange} value={data.year_of_experience} className="pl-20" placeholder="Please enter your year_of_experience" />
                            </div>
                            <div className="col-5 pr-6 mb-15">
                                <label htmlFor="cv" className="block ml-20">cv</label>
                                <input type="file" name="cv" id="cv" onChange={onChange} className="pl-20" placeholder="Please add your cv" />
                            </div>
                            {/* job application end */}

                        </>

                            : <>

                                <div>We are processed your information, now submit Application and we will get back to you shortly</div>



                            </>}



                        <div className="col-10 fix">
                            <button onClick={onSubmit} className="btn btn-primary">Submit Application</button>
                        </div>
                        <p className="form-messege" />
                    </div>
                </div>


                {/*End of Body Content*/}
            </div>
        )
    }
}


function SubmitApplication() {
    return (
        <div>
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

export default SubmitApplication