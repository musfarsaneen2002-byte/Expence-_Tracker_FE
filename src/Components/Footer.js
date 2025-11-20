import React from 'react'

function Footer() {
    return (
        <>
            {/*Start of Footer Widget-area*/}
            <div className="footer-widget-area black-bg pt-120 pb-110">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3 col-sm-4">
                            <div className="single-footer-widget">
                                <h3 className="text-white mb-22">About Us</h3>
                                <p className="text-white pr-10"> Embark on a seamless voyage of discovery with our cutting-edge travel system - the Travel Planner. More than just a trip organizer, it's your personalized gateway to a world of unforgettable experiences. Imagine a tool that not only plans your journey but understands your travel desires, ensuring every moment is tailored to your preferences. Here's why the Travel Planner is your key to unlocking the extraordinary.</p>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-4">
                            <div className="single-footer-widget">
                                <h3 className="text-white mb-26">GET IN TOUCH</h3>
                                <span className="text-white mb-9"><i className="fa fa-phone" />917907960873 </span>
                                <span className="text-white mb-9"><i className="fa fa-envelope" />solutionizeit.x@gmail.com </span>
                                <span className="text-white mb-9"><i className="fa fa-globe" />www. DUMMY CONTENT.com</span>
                                <span className="text-white mb-9"><i className="fa fa-map-marker" />A DUMMY CONTENT,
                                    DUMMY CONTENT,  DUMMY CONTENT,
                                    DUMMY CONTENT (P.O),  DUMMY CONTENT Dt,
                                    Kerala, India, Pin-679325.</span>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-4">
                            <div className="single-footer-widget">
                                <h3 className="text-white mb-21">Helpful Links</h3>
                                <ul className="footer-list">
                                    <li><a href="#">About Us</a></li>
                                    <li><a href="#">Home</a></li>
                                    <li><a href="#">Login </a></li>
                                    <li><a href="#">Register</a></li>
                                    <li><a href="#">recent</a></li>
                                    <li><a href="#"></a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-3 hidden-sm">
                            <div className="single-footer-widget">
                                <h3 className="text-white mb-21">Trending</h3>
                                <ul className="footer-list">
                                    <li><a href="#">Manali</a></li>
                                    <li><a href="#">Singappore</a></li>
                                    <li><a href="#">GOA</a></li>
                                    <li><a href="#">Rajasthan</a></li>
                                    <li><a href="#">Dhubai</a></li>
                                    <li><a href="#">Tokyo</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/*End of Footer Widget-area*/}



            {/* Start of Footer area */}
            <footer className="footer-area blue-bg text-center ptb-20">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="footer-text">
                                <span className="text-white block">
                                    Copyright©
                                    <span>Travel Planner</span>
                                    2023.All right reserved.Created by
                                    <a href="#" className="text-white"> DUMMY CONTENT</a>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            {/* End of Footer area */}

        </>
    )
}

export default Footer