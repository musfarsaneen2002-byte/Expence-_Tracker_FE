import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Footer from '../Components/Footer'
import Header from '../Components/Header'
import HeadingDivider from '../Components/HeadingDivider'
import PackageComponent from '../Components/PackageComponent'
import { app_url } from '../Config'
import HotelComponent from '../Components/HotelComponene'
import { getHotels, getHotelsType, getLocation, getPackageType } from '../Functions/api_calls'


function Body() {

    const [skills, setSkills] = useState([
        { name: "Hotel" },
        { name: "Package" },

    ])
    const [package_types, setPackageTypes] = useState([])
    const [hotel_types, setHotelType] = useState([])
    const [locations, setLocations] = useState([])

    const [hotel, setHotel] = useState([])
    const [packages, setPackages] = useState([])

    const [filter, setFilter] = useState({
        skills: '',
        location: '',
        package_types: '',
        hotel_types: '',
        search: ''
    })


    useEffect(() => {

        const fetchData = async () => {
            window.scrollTo(0, 0);
            try {
                const package_types = await getPackageType("");
                setPackageTypes(package_types)

                const hotel_type = await getHotelsType("");
                setHotelType(hotel_type)

                const locations = await getLocation("");
                setLocations(locations)


            } catch (error) {
                console.error("Error fetching data: ", error);
            }
        };
        fetchData();

    }, [])

    useEffect(() => {
        console.log("Filter : ", filter)

    }, [filter])


    const handleSubmit = async () => {

        // package_types
        // hotel_types
        let params = `?skills=${filter.skills}&location=${filter.location}&search=${filter.search}`
        console.log("filer ", filter)
        console.log("params ", params)

        if (filter.skills == "Hotel") {
            const hotels = await getHotels(params);
            setHotel(hotels)
            setPackages([])
        }
        else if (filter.skills == "Package") {
            const packages = await getPackageType(params);
            setPackages(packages)
            setHotel([])
        }
        else if (filter.skills == "") {
            alert("Please select type")
            return
        }
        else {
            setHotel([])
            setPackages([])
        }




        // axios.get(app_url + '/job/' + params)
        //     .then(res => {
        //         console.log("Filter Result : ", res.data)
        //         setJobs(res.data)
        //     })
        //     .catch(err => {
        //         console.log(err)
        //     })
    }


    const onChange = (e) => {
        console.log("first : ", e.target.name, e.target.value)
        setFilter({ ...filter, [e.target.name]: e.target.value })
    }




    return (
        <div>
            {/*Body Content Start*/}

            {/*Breadcrumb Banner Area Start*/}
            <div className="breadcrumb-banner-area pt-150 bg-3 xbg-opacity-black-60">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="breadcrumb-text">
                                <h2 className="text-center text-dark uppercase mb-17">Search Here</h2>
                                {/* <div className="breadcrumb-bar">
                                    <ul className="breadcrumb text-center m-0">
                                        <li className="text-white uppercase ml-15 mr-15"><a href="index.html">Home</a></li>
                                        <li className="text-white uppercase ml-15 mr-15">Find Your Best Package</li>
                                    </ul>
                                </div> */}
                            </div>
                            <form action="#" method="post">
                                <div className="form-container fix xbg-opacity-blue-85" style={{ display: 'flex', justifyContent: 'center' }}>
                                    <div className="box-select" style={{ display: 'flex' }}>

                                        <div className="select large">
                                            <select name="skills" onChange={onChange} value={filter['skills']} >
                                                <option value={""}>Type</option>
                                                {skills.map((skill, index) => {
                                                    return (<option key={index} value={skill.name}>{skill.name}</option>)
                                                })}
                                            </select>
                                        </div>

                                        {filter['skills'] && <>
                                            {filter['skills'] == "Hotel" &&
                                                <div className="select large">
                                                    <select name="hotel_type" onChange={onChange} value={filter['hotel_type']} >
                                                        <option value={""}>{filter['skills'] ? filter['skills'] : "Choose"} Type</option>
                                                        {hotel_types.map((item, index) => {
                                                            return (<option key={index} value={item.id}>{item.name}</option>)
                                                        })}
                                                    </select>
                                                </div>}

                                            {filter['skills'] == "Package" &&
                                                <div className="select large">
                                                    <select name="package_type" onChange={onChange} value={filter['package_type']} >
                                                        <option value={""}>{filter['skills'] ? filter['skills'] : "Choose"} Type</option>
                                                        {package_types.map((item, index) => {
                                                            return (<option key={index} value={item.id}>{item.name}</option>)
                                                        })}
                                                    </select>
                                                </div>}
                                        </>
                                        }

                                        <div className="select small">
                                            <select name="location" onChange={onChange} value={filter['location']} >
                                                <option value={''}>All Location</option>
                                                {locations.map((location, index) => {
                                                    return (<option key={index} value={location.id}>{location.name}</option>)
                                                })}
                                            </select>
                                        </div>

                                        <div className="select medium">
                                            <input type="text" placeholder="Search by Package Name" onChange={onChange} name="search" value={filter.search} />
                                        </div>
                                    </div>
                                    <button type="button" className="button-dark pull-right" onClick={() => { handleSubmit() }}>Search</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {/*End of Breadcrumb Banner Area*/}
            <div className="job-post-area ptb-120">
                <div className="container">
                    <HeadingDivider heading={"Search Results"} image={"images/icons/1.png"} />
                    <PackageComponent data={packages} type={"Package"} />
                    <HotelComponent data={hotel} type={"Hotel"} />
                </div>
            </div>
            {/*End of Body Content*/}
        </div>
    )
}

function Jobs() {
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

export default Jobs