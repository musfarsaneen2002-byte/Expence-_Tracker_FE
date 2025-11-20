
import React, { useEffect } from 'react'
import { useHistory } from 'react-router-dom';
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import axios from 'axios'
import { getUser } from '../Functions/api_calls';

import { useContext } from 'react';
import { Context } from '../App'
import { app_url, user_id, project_token } from '../Config';

function Body({ type }) {

    const { token, setToken, setAdminUser, } = useContext(Context)

    const history = useHistory();

    const [data, setData] = React.useState(
        {
            id: "",
            username: "",
            first_name: "",
            last_name: "",
            password: "",
            confirm_password: "",
            email: "",
            mobile_number: "",
            is_active: '1',
        }
    )

    const onChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const onSubmit = (e) => {
        console.log(data)
        // add the data to the database, path is /user/



        if (data.password !== data.confirm_password) {
            alert("Passwords do not match")
            return
        }
        // email validation with regex
        if (!data.email.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i)) {
            alert("email seems Invalid")
            return
        }

        axios.post(app_url + "/user/", data)
            .then(res => {
                console.log(res)
                if (res.data.status) {
                    alert("User details updated, Please login to continue")


                    localStorage.removeItem(project_token)
                    setToken(null)
                    history.push('/')
                    document.location.reload()

                }
                else {
                    alert("Error creating user: : " + res.data.message)
                    console.log(res.data)
                }
            })
            .catch(err => {
                alert("Error creating user, see console for details")
                console.log(err)
            })
    }

    useEffect(() => {

        console.log("Context Values ", token)
        console.log("Config project_token ", project_token)

        // reload if type changes
        console.log("first time called")
        // getUserData()


        // const user_data = await getUser("");
        // setData(user_data[0])

        setData(token.data)

    }, [])






    return (
        <div>
            {/*Body Content Start*/}

            <div className="contact-form-and-info">
                <div className="contact-form white-bg form-box fix pr-125 pl-125 pt-40 pb-35">
                    {/* <h2>{type.toUpperCase() === "OUTSIDER" ? "Register Accound " : type.toUpperCase()}</h2> */}

                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="username" className="block ml-20">Username</label>
                        <input value={data.username} onChange={onChange} type="text" name="username" id="username" className="pl-20" placeholder="Please enter your username" />
                    </div>
                    <div className="col-5 pl-6 mb-15">
                        <label htmlFor="email" className="block ml-20">Email</label>
                        <input value={data.email} onChange={onChange} type="text" name="email" id="email" className="pl-20" placeholder="Please enter your email" />
                    </div>
                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="first_name" className="block ml-20">First Name</label>
                        <input value={data.first_name} onChange={onChange} type="text" name="first_name" id="first_name" className="pl-20" placeholder="Please enter your first name" />
                    </div>
                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="last_name" className="block ml-20">Last Name</label>
                        <input value={data.last_name} onChange={onChange} type="text" name="last_name" id="last_name" className="pl-20" placeholder="Please enter your last name" />
                    </div>
                    {/* <div className="col-5 pr-6 mb-15">
                        <label htmlFor="phone_number" className="block ml-20">Phone Number</label>
                        <input value={data.phone_number} onChange={onChange} type="text" name="phone_number" id="phone_number" className="pl-20" placeholder="Please enter your phone number" />
                    </div> */}
                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="password" className="block ml-20">Password</label>
                        <input onChange={onChange} type="text" name="password" id="password" className="pl-20" placeholder="Please enter your password" />
                    </div>
                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="confirm_password" className="block ml-20">Confirm Password</label>
                        <input onChange={onChange} type="text" name="confirm_password" id="confirm_password" className="pl-20" placeholder="Please enter your confirm password" />
                    </div>
                    <div className="col-5 pr-6 mb-15">
                        <label htmlFor="mobile_number" className="block ml-20">Mobile Number</label>
                        <input onChange={onChange} value={data.mobile_number} type="text" name="mobile_number" id="mobile_number" className="pl-20" placeholder="Please enter your phone number" />
                    </div>

                    <div className="col-10 fix">
                        <button onClick={onSubmit} className="btn btn-primary ">Update</button>
                    </div>
                    <p className="form-messege" />

                </div>
            </div>


            {/*End of Body Content*/}
        </div>
    )
}

function Profile() {
    return (
        <>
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
        </>

    )
}

export default Profile