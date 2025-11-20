import React, { useEffect } from 'react'

import { useHistory, Redirect, Link } from 'react-router-dom'
import { ShowFailedMessage, ShowSuccessMessage } from '../Functions/function'
import { useContext } from 'react';
import { useState } from 'react';

import axios from 'axios'

import { Context } from '../App'

import { project_token, url } from '../Config'



function Navbar() {

    const { token, setToken, setAdminUser, } = useContext(Context)
    const history = useHistory();

    const [tkn, setTkn] = useState("")

    const dummyLogout = () => {
        localStorage.removeItem(project_token)
        setToken(null)
        history.push('/')
        document.location.reload()
    }

    useEffect(() => {
        setTkn(token)
    }, [token])

    // console.log("TOKEN IN NAVBAR", token)

    return (
        <>

            {/* Navbar starts */}
            <div className="col-md-9 hidden-sm hidden-xs">
                <div className="pull-right">
                    <nav id="primary-menu">
                        <ul className="main-menu text-right">
                            <li><Link to="/home">Home </Link>

                            </li>

                            <li><Link >{(tkn == "guest" && token?.token != "guest") ? "Guest A/C" : "My Profile"}</Link>
                                {(tkn != "guest" && token?.token != "guest") &&
                                    <ul className="dropdown">
                                        <li><Link to="/profile"  >My Details</Link></li>
                                        <li><Link to="/my-application/event" >My Bookings</Link></li>
                                        {/* <li><Link to="/my-application/job" >My Job Applications</Link></li> */}
                                    </ul>
                                }
                            </li>
                            {/* <li><Link to="/jobs">Explore</Link></li> */}

                            {/* <li><Link >Register</Link>
                                <ul className="dropdown">
                                    <li><Link to="/job-post"  >Register Job</Link></li>
                                </ul>
                            </li> */}
                        </ul>
                    </nav>
                    <div className="login-btn pt-36">
                        <a onClick={dummyLogout}

                            className="xmodal-view button" href="#"
                        // data-toggle="modal" data-target="#productModal"
                        >Logout</a>
                    </div>
                </div>
            </div>
            {/* Navbar end */}

        </>
    )
}

export default Navbar