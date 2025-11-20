import axios from 'axios'
import React, { useEffect } from 'react'
import { useHistory, useParams } from 'react-router-dom'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import HeadingDivider from '../Components/HeadingDivider'
import JobComponent from '../Components/PackageComponent'
import { app_url } from '../Config'
import { registerUser } from '../Functions/api_calls'

import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { Link } from 'react-router-dom/cjs/react-router-dom.min'


function Body({ type }) {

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

    const onSubmit = async (e) => {
        console.log(data)
        // return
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

        const response = await registerUser(data);

        if (response.status) {
            alert("Registration success")
            window.location.href = "/login"
        }
        else {
            alert("Registration failed")
            console.log("Response", response)
        }


    }

    useEffect(() => {
        // reload if type changes

        if (type === "employee") {
            setData({ ...data, is_employee: '1', is_employer: '0' })
        }
        else if (type === "employer") {
            setData({ ...data, is_employee: '0', is_employer: '1' })
        }

    }, [type])




    return (
        <div>
            {/*Body Content Start*/}

            <div className="contact-form-and-info">
                <div className="contact-form white-bg form-box fix pr-125 pl-125 pt-40 pb-35">
                    <h2>Register Accound</h2>

                    

                    {/* <div className="col-5 pr-6 mb-15">
                        <label htmlFor="username" className="block ml-20">Username</label>
                        <input onChange={onChange} type="text" name="username" id="username" className="pl-20" placeholder="Please enter your username" />
                    </div> */}
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Username</InputGroup.Text>
                        <Form.Control  onChange={onChange}  name="username" id="username"  placeholder="Please enter your username"  />
                    </InputGroup>

                    
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Email</InputGroup.Text>
                        <Form.Control  onChange={onChange}  name="email" id="email"  placeholder="Please enter your email"  />
                    </InputGroup>

                    <InputGroup className="mb-3">
                        <InputGroup.Text>First name</InputGroup.Text>
                        <Form.Control  onChange={onChange}  name="first_name" id="first_name"  placeholder="Please enter your first name"  />
                    </InputGroup>



                    <InputGroup className="mb-3">
                        <InputGroup.Text>Last name</InputGroup.Text>
                        <Form.Control  onChange={onChange}  name="last_name" id="last_name"  placeholder="Please enter your last name"  />
                    </InputGroup>



                    <InputGroup className="mb-3">
                        <InputGroup.Text>Password</InputGroup.Text>
                        <Form.Control  onChange={onChange}  name="password" id="password"  placeholder="Please enter your password"  />
                    </InputGroup>



                    <InputGroup className="mb-3">
                        <InputGroup.Text>Confirm password</InputGroup.Text>
                        <Form.Control  onChange={onChange}  name="confirm_password" id="confirm_password"  placeholder="Conform your password"  />
                    </InputGroup>

                    <InputGroup className="mb-3">
                        <InputGroup.Text>Mobile number</InputGroup.Text>
                        <Form.Control  onChange={onChange}  name="mobile_number" id="mobile_number"  placeholder="Please enter your mobile number"  />
                    </InputGroup>




                    <div className="col-10 fix">
                        <button onClick={onSubmit} className="btn btn-primary ">Register</button>
                    </div>
                    <p className="form-messege" />
                    <div className="xtext-center">
                        <Link to={"/"} >Back to login</Link>
                    </div>


                </div>
            </div>


            {/*End of Body Content*/}
        </div>
    )
}

function Registration() {
    const { type } = useParams()
    console.log(type)
    return (<div>
        {/*Main Wrapper Start*/}
        {/* <div className="as-mainwrapper"> */}
        {/*Bg White Start*/}
        {/* <div className="bg-white"> */}
        {/* <div>Home</div>
            <button onClick={dummyLogout}>unset</button> */}
        {/* <Header type={type} /> */}





        <section className="vh-100" style={{ backgroundColor: '#eee' }}>
            <div className="container h-100">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col-lg-12 col-xl-11">
                        <div className="card text-black" style={{ borderRadius: 25 }}>
                            <div className="card-body p-md-5">
                                <div className="row justify-content-center">
                                    <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1">
                                        <Body type={type} />

                                    </div>
                                    <div className="col-md-10 col-lg-6 col-xl-7 d-flex align-items-center order-1 order-lg-2">
                                        <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp" className="img-fluid" alt="Sample image" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>


        {/* Body part End Here */}


        {/* <Footer /> */}


        {/* </div> */}
        {/*End of Bg White*/}
        {/* </div> */}
        {/*End of Main Wrapper Area*/}

        {/* <LoginPopup /> */}



    </div>
    )
}

export default Registration

