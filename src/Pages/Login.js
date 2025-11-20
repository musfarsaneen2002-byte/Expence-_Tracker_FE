import React, { useEffect } from 'react'
import { useHistory, Redirect, Link } from 'react-router-dom'
import { ShowFailedMessage, ShowSuccessMessage } from '../Functions/function'
import { useContext } from 'react';
import { useState } from 'react';

import axios from 'axios'

import { Context } from '../App'

import { project_token, app_url } from '../Config'


import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';



function Login() {
    const { token, setToken, setAdminUser, } = useContext(Context)
    const [userData, setUserData] = useState({
        username: "",
        password: ""
    })
    const [BtnLoading, setBtnLoading] = useState(false)

    const history = useHistory();

    useEffect(() => {
        console.log(userData)

        return () => {
            setUserData({
                username: "",
                password: ""
            })
        }
    }, [])

    const handleGuest = async (e) => {

        let localStorage_setup = localStorage.setItem(project_token, JSON.stringify({ 'token': "guest", "data": {} }))
        setToken("guest")

        console.log("Local Storage setup ", localStorage_setup)
        history.push('/home')

    }

    const handleLogin = async (e) => {
        e.preventDefault();


        if (userData.username === "") {
            alert("Username is required")
            return
        }
        if (userData.password === "") {
            alert("Password is required")
            return
        }

        setBtnLoading(true)

        var formData = new FormData()
        formData.append("username", userData.username)
        formData.append("password", userData.password)

        var config = {
            method: 'post',
            url: app_url + '/user/login/',
            data: formData
        };
        console.log('GET API config', config)

        await axios(config)
            .then(function (response) {
                console.log("GET API response", response)


                if (response.data.status) {
                    localStorage.setItem(project_token, JSON.stringify({ 'token': response.data.data.id, "data": response.data.data }))
                    setUserData({
                        username: "",
                        password: ""
                    })

                    setToken(response.data.data.token)
                    history.push('/home')
                    ShowSuccessMessage(response.data.message)
                    setBtnLoading(false)
                    document.location.reload()
                }
                else if (response.data.message.includes('Unable to log in with provided credentials')) {


                    alert("Username or Password is incorrect")


                    setBtnLoading(false)
                }

                else {
                    setBtnLoading(false)
                    ShowFailedMessage(response.data.message)
                }
            })
            .catch(function (error) {
                console.log("GET API error", error)
                let err = JSON.stringify(error)
                setBtnLoading(false)


                if (err.match('400')) {
                    ShowFailedMessage('Invalid Credential')

                }
            });

    }

    const dummyLogin = () => {

        // ShowSuccessMessage("Successfully Logged In")


        localStorage.setItem(project_token, JSON.stringify({ 'token': "dummy" }))
        setToken({ 'token': "dummy" })
        history.push('/home')
        document.location.reload()
    }

    const dummyLogout = () => {
        localStorage.removeItem(project_token)
        setToken(null)
        history.push('/')
        document.location.reload()
    }

    if (token && token.token != "guest") {
        console.log("token got")
        return <Redirect to="/home" />
    }

    const onChange = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value })
    }

    return (
        <>



            <div className="cmodal-body "  >
                <div className="form-pop-up-content ptb-60 pl-60 pr-60 " style={{marginTop:'100px', display: 'flex', justifyContent: 'center', alignItems: "center", flexDirection: "column" }}>
                    <div className="area-title text-center mb-43">
                        <h2 className="pt-7 pb-7 pl-40 pr-40">Login</h2>
                    </div>
                    {/* <form method="post" action="#"> */}
                    <div className="form-box" style={{ maxWidth: "600px" }} >

                    <InputGroup className="mb-3">
                        <InputGroup.Text>username</InputGroup.Text>
                        <Form.Control  onChange={onChange}   value={userData.username}  id="username" name='username'  placeholder="Please enter username"  />
                    </InputGroup>



                    <InputGroup className="mb-3">
                        <InputGroup.Text>Password</InputGroup.Text>
                        <Form.Control type="password"  onChange={onChange} value={userData.password}  name="password" id="password"  placeholder="Please enter your password"  />
                    </InputGroup>


                    
                    </div>
                    {/* <div className="fix ptb-30">
                            <span className="remember pull-left"><input className="p-0 pull-left" type="checkbox" />Remember Me</span>
                            <span className="pull-right"><a href="#">Forget Password?</a></span>
                        </div> */}
                    <div className="text-center">
                        <button onClick={handleLogin} className="btn btn-primary large-button mt-10 mb-10">SignIn</button>
                        {/* <button onClick={handleGuest} className="btn btn-primary large-button mt-10 mb-10">Continue As Guest</button> */}
                    </div>
                   
                    {/* </form> */}
                </div>
            </div>
            {/* <div>Login</div>
            <button onClick={dummyLogin}>Submit</button>
            <button onClick={dummyLogout}>unset</button> */}
             <div className="text-center">
                        <Link to={"/registration/outsider"} >New user? Create an account</Link>
                    </div>

        </>
    )
}

export default Login