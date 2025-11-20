import React, { useEffect } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import { app_url, user_id } from '../Config'
import { getHotels, postBooking, getPackage } from '../Functions/api_calls'
// import { useLocation } from 'react-router-dom/cjs/react-router-dom'

// Hotel Details Page

function Body() {

    const default_data = {
        package: "",
        packageId: "",
        packageName: "",
        hotel: "",
        hotelId: "",
        hotel_name: "",
        type: "",
        typeId: "",
        typeName: "",
        package_price: "",
        hotel_price: "",
        total_price: "",
        booking_date_from: new Date(new Date().getTime() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
        booking_date_to: new Date(new Date().getTime() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
        discount: "",
        number_of_people: "",
        is_paid: "",
        booking_status: "",
        user: "",
    }

    const [data, setData] = React.useState(default_data)

    const id = useParams().id
    const location = useLocation();
    const type = location.state ? location.state.type : null;



    useEffect(() => {



        const fetchData = async () => {
            window.scrollTo(0, 0);
            try {
                let params = ""
                if (id) {
                    params = "?id=" + id
                }

                let get_data = null

                if (type.toLowerCase() == "hotel") {
                    get_data = await getHotels(params);

                }
                else if (type.toLowerCase() == "package") {
                    get_data = await getPackage(params);

                }
                else {
                    alert("Something went wrong")
                }

                console.log("get_data", get_data)
                if (get_data.length > 0) {
                    console.log("Data", data)
                    console.log("Data", get_data[0])

                    setData({
                        ...data,
                        ...get_data[0]
                    })
                }
                // setRecenHotels(hotels)
            } catch (error) {
                console.error("Error fetching packages: ", error);
            }
        };
        fetchData();
    }, [])




    const onChange = (e) => {
        console.log("first : ", e.target.name, e.target.value)
        setData({ ...data, [e.target.name]: e.target.value })
    }



    const getSingleJob = async () => {
        const response = await fetch(app_url + `/job/?id=${id}`)
        const data = await response.json()
        setData(data[0])
        console.log("Job data", data[0])
    }

    const handleSubmit = async () => {




        console.log("Booking data", data)
        console.log("Booking type", type)

        let data_booking = {}

        if (type == "hotel") {
            // alert("Type hotel")
            data_booking = {
                ...data_booking,
                hotel: data.id,
                hotelId: data.id,
                hotel_name: data.name,
                hotel_price: data.rate,
            }
            console.log("Hotel data", data_booking)

        }
        else if (type == "package") {
            // alert("Type package")
            data_booking = {
                ...data_booking,
                package: data.id,
                packageId: data.id,
                packageName: data.name,
                package_price: data.rate,
            }
            console.log("Package data", data_booking)
        }
        else {
            alert("Something went wrong")
        }

        data_booking = {
            ...data_booking,

            type: data.type.id,
            typeId: data.type.id,
            typeName: data.type.name,

            total_price: data.rate,
            booking_date_from: data.booking_date_from,
            booking_date_to: data.booking_date_to,
            discount: 0,
            number_of_people: data.number_of_people,
            is_paid: 0,
            // booking_status: "0",
            user: user_id,
        }



        console.log("Prepaired Booking data", data_booking)
        if (data.booking_date_from == "" || data.booking_date_from == null) {
            alert("Please select booking date from")
            return
        }
        if (data.booking_date_to == "" || data.booking_date_to == null) {
            alert("Please select booking date to")
            return
        }
        if (data.booking_date_to < new Date().toISOString().slice(0, 10)) {
            alert("Booking date to should be greater than today")
            return
        }
        if (data.number_of_people == "" || data.number_of_people == null) {
            alert("Please select number of people")
            return
        }
        if (data.booking_date_from > data.booking_date_to) {
            alert("Booking date from should be less than booking date to")
            return
        }




        if (data.booking_date_from < new Date().toISOString().slice(0, 10)) {
            alert("Booking date from should be greater than today")
            return
        }

        if (data.number_of_people > data.available_rooms) {
            alert("Number of people should be less than available rooms")
            return
        }
        if (data.number_of_people <= 0) {
            alert("Number of people should be greater than 0")
            return
        }

        // API call
        const response = await postBooking(data_booking)
        console.log("Booking response", response)
        if (response.status) {
            alert("Booking success")
            window.location.href = "/home"
        }
        else {
            alert("Booking failed")
        }


    }

    return (
        <>
            {/*Breadcrumb Banner Area Start*/}
            <div className="breadcrumb-banner-area pt-94 pb-85 xbg-3 xbg-opacity-dark-blue-90">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="breadcrumb-text">
                                {/* <h2 className="text-center text-dark uppercase mb-17 ">Details</h2> */}
                                <img style={{ width: '100%' }} src={data.banner_image} alt />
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
                                    <div className="area-title text-center">
                                        <h2 className="pt-10 pb-10">{type.toUpperCase()} / {data.name} </h2>
                                        <h3>Just for - {data.rate} <del className='text-danger ml-10'>{data.actual_price}</del> </h3>

                                    </div>
                                    <div className="title uppercase pt-70 pb-26"><span className="paragraph"  >{data.description}</span></div>
                                    <div className="single-job-form">
                                        <p>{data.address}</p>
                                    </div>

                                    <img src={data.normal_image} width={800} />

                                    <div className="title uppercase mt-58 mb-25"><span>Booking date from</span></div>
                                    <div className="single-job-form">
                                        <div className="single-info mb-14">
                                            <input type="date" value={data.booking_date_from} onChange={onChange} name='booking_date_from' />
                                        </div>
                                    </div>
                                    <div className="title uppercase mt-58 mb-25"><span>Booking date to</span></div>
                                    <div className="single-job-form">
                                        <div className="single-info mb-14">
                                            <input type="date" value={data.booking_date_to} onChange={onChange} name="booking_date_to" />
                                        </div>
                                    </div>


                                    <div className="title uppercase mt-58 mb-25"><span>Number of people</span></div>
                                    <div className="single-job-form">
                                        <div className="single-info mb-14">
                                            <input type="number" name='number_of_people' onChange={onChange} value={data.number_of_people} />
                                        </div>
                                    </div>

                                    <div className="mt-38">
                                        <Link to="/" className="button button-large-box button-red lg-btn mr-20">back</Link>
                                        <Link onClick={() => handleSubmit()}
                                            className="button button-large-box lg-btn">Apply</Link>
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


function Job() {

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

export default Job