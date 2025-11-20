import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import { app_url } from '../Config'

function Body() {

    const [event, setEvent] = React.useState({
        "id": "",
        "name": "",
        "starting_date": "",
        "ending_date": "",
        "details": "",
        "banner_image": "",
        "phone_number": "",
        "venue": "",
        "created_at": "",
        "is_active": ""
    })

    const id = useParams().id

    useEffect(() => {

        // Scroll to top
        window.scrollTo(0, 0)

        getSingleEvent()

    }, [])

    const getSingleEvent = async () => {
        const response = await fetch(app_url + `/event/?id=${id}`)
        const data = await response.json()
        setEvent(data[0])

        console.log("Event data", data[0])
    }





    return (
        <>
            {/*Breadcrumb Banner Area Start*/}
            <div className="breadcrumb-banner-area pt-94 pb-85 bg-3 xbg-opacity-dark-blue-90">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="breadcrumb-text">
                                <h2 className="text-center text-dark uppercase mb-17 ">Event Details</h2>
                                {/* <div className="breadcrumb-bar">
                                    <ul className="breadcrumb text-center m-0">
                                        <li className="text-white uppercase ml-15 mr-15"><a href="index.html">Home</a></li>
                                        <li className="text-white uppercase ml-15 mr-15">Job Details</li>
                                    </ul>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/*End of Breadcrumb Banner Area*/}


            {/*Start of Single Job Post Area*/}
            <div className="single-job-post-area pt-70 mb-120">
                <div className="container">
                    <div className="row">
                        <div className="col-md-8 col-md-offset-2">
                            <form action="#">
                                <div className="single-job-content">
                                    <img src={event.banner_image} alt="" style={{ width: '100%' }} />
                                    <div className="area-title text-center">
                                        <h2 className="pt-10 pb-10">{event.name}</h2>
                                    </div>
                                    <div className="title uppercase pt-70 pb-26"><textarea style={{height:'100px'}} value={event.details}/></div>
                                    <div className="single-job-form">
                                        <p>{event.phone_number}</p>
                                    </div>
                                    <div className="title uppercase mt-58 mb-25"><span className="medium">benefits</span></div>
                                    <div className="single-job-form">
                                        <div className="single-info mb-14">
                                        <textarea style={{height:'100px'}} value={event.benefits}/>
                                        </div>
                                    </div>
                                    <div className="title uppercase mt-58 mb-25"><span>Event Requirements</span></div>
                                    <div className="single-job-form">
                                        <div className="single-info mb-14">
                                        <textarea style={{height:'100px'}} value={event.requirements}/>
                                        </div>
                                    </div>
                                    <div className="title uppercase pt-47 pb-26"><span className="medium">how to apply</span></div>
                                    <div className="single-job-form">
                                        <p>You can apply via the web site by clicking apply button below or you can apply at the event location, its better to apply via website</p>
                                    </div>
                                    <div className="mt-38">
                                        <Link to="/" className="button button-large-box button-red lg-btn mr-20">back</Link>
                                        <Link to={"/submit-application/event/" + id} className="button button-large-box lg-btn">Apply</Link>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {/*End of Single Job Post Area*/}


        </>
    )
}


function Event() {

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

export default Event