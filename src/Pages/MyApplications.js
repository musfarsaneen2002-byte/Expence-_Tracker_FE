import axios from 'axios'
import React from 'react'
import { useHistory, useParams } from 'react-router-dom'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import { app_url, user_id } from '../Config'
import { getBooking } from '../Functions/api_calls'


function Body({ type }) {

    const sample_booking_data = [
        {
            "id": 1,
            "created_date": "2023-11-06",
            "updated_date": "2023-11-15",
            "packageId": 3,
            "packageName": "Couple Package",
            "hotelId": 20,
            "hotel_name": "HimalayanRiversideResort",
            "typeId": null,
            "typeName": "Couple Package",
            "package_price": "20000.00",
            "hotel_price": "60000.00",
            "total_price": "80000.00",
            "booking_date_from": "2023-12-07T03:00:00Z",
            "booking_date_to": "2023-12-17T05:00:00Z",
            "discount": "500.00",
            "number_of_people": 5,
            "is_paid": true,
            "booking_status": "1",
            "package": 1,
            "hotel": 1,
            "type": 1,
            "user": 2
        },
    ]

    const [bookings, setbookings] = React.useState([])

    const history = useHistory();



    React.useEffect(() => {

        const fetchData = async () => {
            try {
                // setbookings(default_booking)
                let get_data = await getBooking("?user=" + user_id);

                console.log("first get data: ", get_data)
                if (get_data.length > 0) {
                    setbookings(get_data)
                }
            } catch (error) {
                console.error("Error fetching data: ", error);
            }
        };
        fetchData();







    }, [])


    return (
        <>

            <div className="candidates-area ptb-120">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="section-title text-center ">
                                <h2 className="uppercase">Your {type} bookings</h2>
                                <div className="separator mt-35 mb-77">
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="job-post-container fix mb-70">

                                {bookings.map((item, index) => {
                                    return <ApplcationCard item={item} />
                                })

                                }
                            </div>

                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}


function ApplcationCard({ item }) {
    // {
    //     "id": 1,
    //     "created_date": "2023-11-06",
    //     "updated_date": "2023-11-15",
    //     "packageId": 3,
    //     "packageName": "Couple Package",
    //     "hotelId": 20,
    //     "hotel_name": "HimalayanRiversideResort",
    //     "typeId": null,
    //     "typeName": "Couple Package",
    //     "package_price": "20000.00",
    //     "hotel_price": "60000.00",
    //     "total_price": "80000.00",
    //     "booking_date_from": "2023-12-07T03:00:00Z",
    //     "booking_date_to": "2023-12-17T05:00:00Z",
    //     "discount": "500.00",
    //     "number_of_people": 5,
    //     "is_paid": true,
    //     "booking_status": "1",
    //     "package": 1,
    //     "hotel": 1,
    //     "type": 1,
    //     "user": 2
    // }
    console.log("Item is: ", item)
    return (
        <div className="single-job-post fix" style={{ margin: '10px', border: '1px solid #f7f7f7', borderRadius: '10px', backgroundColor: '#f7f7f7' }}>
            <div className="job-title col-5 ">
                <span className="pull-left block mtb-17">
                    <a href="#"><img style={{ maxWidth: '200px', maxHeight: '100px' }} src={item.image} alt /></a>
                </span>
                <div className="fix pl-30 mt-29">
                    <h4 className="mb-5">{item?.packageName}</h4>
                    <p>type : {item.typeName} </p>
                    <p>hotel_name : {item.hotel_name} </p>
                    <p>total_price : {item.total_price} </p>
                    <p>number_of_people : {item.number_of_people} </p>
                    <p>booking_date_from : {item.booking_date_from} </p>
                    <p>booking_date_to : {item.booking_date_to} </p>
                </div>
            </div>
            <div className="address col-2 ">
                <h className="mtb-30 block">{item.hotel_name}</h>
            </div>
            <div className=" keyword col-3 pt-39  " style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }} >
                <a href="#" className="button">{item.booking_status}</a>
            </div>
        </div>
    )
}

function MyApplications() {
    const { type } = useParams()

    return (<div>
        {/*Main Wrapper Start*/}
        <div className="as-mainwrapper">
            {/*Bg White Start*/}
            <div className="bg-white">
                {/* <div>Home</div>
            <button onClick={dummyLogout}>unset</button> */}
                <Header type={type} />
                {/* Body part here */}
                <Body type={type} />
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

export default MyApplications