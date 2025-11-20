import React from 'react'
import axios from 'axios'
import { app_url } from '../Config'

function FunfactorArea() {

    const [total_locations, setTotalLocations] = React.useState('100+')
    const [total_hotel, setTotalHotels] = React.useState('7895')
    const [total_packages, setTotalPackages] = React.useState('10M+')
    const [total_users, setTotalUsers] = React.useState('1M+')

    React.useEffect(() => {
        // getStastics();
    }, [])


    const getStastics = async () => {
        const url = app_url + "/stastics/"
        console.log("URL : ", url)
        axios.get(url).then((res) => {
            console.log("Stastics called : ", res.data)
            setTotalLocations(res.data.Data.total_locations)
            setTotalHotels(res.data.Data.total_users)
            setTotalPackages(res.data.Data.total_packages)
            setTotalUsers(res.data.Data.total_users)
        }).catch((err) => {
            console.log(err)
        })
    }







    return (
        <div className="fun-factor-area bg-1 text-center fix bg-opacity-blue-10 ptb-120">
            <div className="container">
                <div className="row">
                    <div className="col-md-3 col-sm-3">
                        <div className="single-fun-factor">
                            <h3 className="pb-15 mb-23">Location</h3>
                            <h1><span className="counter">{total_locations}</span></h1>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-3">
                        <div className="single-fun-factor">
                            <h3 className="pb-15 mb-23">Hotel</h3>
                            <h1><span className="counter">{total_hotel}</span></h1>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-3">
                        <div className="single-fun-factor">
                            <h3 className="pb-15 mb-23">Holiday Packages</h3>
                            <h1><span className="counter">{total_packages}</span></h1>
                        </div>
                    </div>
                    <div className="col-md-3 col-sm-3">
                        <div className="single-fun-factor">
                            <h3 className="pb-15 mb-23">Users</h3>
                            <h1><span className="counter">{total_users}</span></h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FunfactorArea