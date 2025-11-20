import React from 'react'
import { Link } from 'react-router-dom';

import Navbar from './Navbar';

import logo from "../Assets/images/logo/logo.png"

function Header({ type }) {


    return (
        <header id="sticky-header" className="header-area">
            <div className="container">
                <div className="row">
                    <div className="col-md-3 col-xs-12">
                        <div className="logo"><Link to="/"><img height={80} src={logo} alt="JobHelp" /></Link>
                        </div>
                    </div>
                    {type !== "outsider" && <Navbar />}

                </div>
            </div>
            {/* Mobile Menu Area start */}
            <div className="mobile-menu-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-md-12 col-sm-12">
                            <div className="mobile-menu">
                                <nav id="dropdown">
                                    <ul>
                                        <li><a href="index.html">HOME</a>
                                            <ul>
                                                <li><a href="index.html">Slider Style 1</a></li>
                                                <li><a href="index-2.html">Slider Style 2</a></li>
                                                <li><a href="index-3.html">Image Overlay Light</a></li>
                                                <li><a href="index-4.html">Image Overlay Dark</a></li>
                                                <li><a href="index-5.html">Background Image</a></li>
                                                <li><a href="index-6.html">Menu With Image 1</a></li>
                                                <li><a href="index-7.html">Menu With Image 2</a></li>
                                                <li><a href="index-8.html">Video Background</a></li>
                                                <li><a href="index-9.html">Fixed Background</a></li>
                                                <li><a href="index-10.html">Box Layout</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="job-board.html">Find Your Best Package</a>
                                            <ul className="sub-menu">
                                                <li><a href="single-job-post.html">Single Job</a></li>
                                                <li><a href="job-details.html">Job Details</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="#">Features</a>
                                            <ul className="sub-menu">
                                                <li><a href="#">Slider Style</a>
                                                    <ul className="sub-menu">
                                                        <li><a href="slider-style-1.html">Slider Style 1</a></li>
                                                        <li><a href="slider-style-2.html">Slider Style 2</a></li>
                                                        <li><a href="background-image.html">Image Background</a>
                                                        </li>
                                                        <li><a href="video-background.html">Video Background</a>
                                                        </li>
                                                        <li><a href="fixed-image.html">Fixed Background</a></li>
                                                        <li><a href="text-animation-1.html">Text Animation 1</a>
                                                        </li>
                                                        <li><a href="text-animation-2.html">Text Animation 2</a>
                                                        </li>
                                                        <li><a href="text-animation-3.html">Text Animation 3</a>
                                                        </li>
                                                    </ul>
                                                </li>
                                                <li><a href="#">Menu Style</a>
                                                    <ul className="sub-menu">
                                                        <li><a href="menu-style-1.html">Default Menu</a></li>
                                                        <li><a href="menu-style-2.html">Menu With Top Bar</a></li>
                                                        <li><a href="menu-style-3.html">Menu Center</a></li>
                                                        <li><a href="menu-style-4.html">Menu Transparent</a></li>
                                                        <li><a href="menu-style-5.html">Menu White</a></li>
                                                        <li><a href="menu-style-6.html">Menu Border</a></li>
                                                    </ul>
                                                </li>
                                                <li><a href="#">Page Title</a>
                                                    <ul className="sub-menu">
                                                        <li><a href="breadcrumb-center.html">Title Center</a></li>
                                                        <li><a href="breadcrumb-left.html">Title Left</a></li>
                                                        <li><a href="breadcrumb-right.html">Title Right</a></li>
                                                        <li><a href="breadcrumb-dark.html">Title Dark</a></li>
                                                        <li><a href="breadcrumb-fixed.html">Title Fixed</a></li>
                                                    </ul>
                                                </li>
                                                <li><a href="#">Footer Style</a>
                                                    <ul className="sub-menu">
                                                        <li><a href="footer-style-1.html">Footer Style 1</a></li>
                                                        <li><a href="footer-style-2.html">Footer Style 2</a></li>
                                                        <li><a href="footer-style-3.html">Footer Style 3</a></li>
                                                        <li><a href="footer-style-4.html">Footer Style 4</a></li>
                                                    </ul>
                                                </li>
                                            </ul>
                                        </li>
                                        <li><a href="resume.html" target="_blank">Resume</a></li>
                                        <li><a href="#">Shortcode</a>
                                            <ul className="sub-menu">
                                                <li><a href="shortcode-job-posts.html">Job Posts</a></li>
                                                <li><a href="shortcode-candidates.html">Candidates </a></li>
                                                <li><a href="shortcode-advertise.html">Advertise</a></li>
                                                <li><a href="shortcode-blog.html">Blog</a></li>
                                                <li><a href="shortcode-testimonial.html">Testimonial </a></li>
                                                <li><a href="shortcode-contact-form.html">Contact Form</a></li>
                                                <li><a href="shortcode-map.html">Map</a></li>
                                                <li><a href="shortcode-fun-facts.html">Fun Facts</a></li>
                                                <li><a href="image-gallery.html">Image Gallery</a></li>
                                                <li><a href="video-gallery.html">Video Gallery</a></li>
                                                <li><a href="shortcode-address.html">Address</a></li>
                                                <li><a href="shortcode-alerts.html">Alerts</a></li>
                                                <li><a href="shortcode-button.html">Buttons</a></li>
                                                <li><a href="shortcode-breadcrumbs.html">Breadcrumbs </a></li>
                                                <li><a href="shortcode-pagination.html">Pagination </a></li>
                                                <li><a href="shortcode-progressbar.html">Progressbar </a></li>
                                                <li><a href="text-animation-1.html">Text Animation 1</a></li>
                                                <li><a href="text-animation-2.html">Text Animation 2</a></li>
                                                <li><a href="text-animation-3.html">Text Animation 3</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="#">Page</a>
                                            <ul className="sub-menu">
                                                <li><a href="job-board.html">Find Your Best Package</a></li>
                                                <li><a href="single-job-post.html">Single Job</a></li>
                                                <li><a href="job-details.html">Job Details</a></li>
                                                <li><a href="candidates.html">Candidates</a></li>
                                                <li><a href="resume.html">Resume</a></li>
                                                <li><a href="blog.html">Blog Page</a></li>
                                                <li><a href="blog-details.html">Blog Details</a></li>
                                                <li><a href="login.html">Login Page</a></li>
                                                <li><a href="login-two.html">Login Page Two</a></li>
                                                <li><a href="contact.html">Contact</a></li>
                                            </ul>
                                        </li>
                                        <li><a href="blog.html">Blog</a>
                                            <ul className="sub-menu">
                                                <li><a href="blog-details.html">Blog Details</a></li>
                                            </ul>
                                        </li>
                                        <li><Link to="/registration">Register</Link></li>
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Mobile Menu Area end */}
        </header>
    )
}

export default Header