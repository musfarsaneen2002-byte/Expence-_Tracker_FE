import React from 'react'
import { Link } from 'react-router-dom'

function PackageComponent({ data, type }) {
    console.log(type, " PackageComponent data", data)

    // "id": 1,
    // "name": "React Developer",
    // "logo": "http://localhost:8000/media/company_photo/Google__G__Logo.svg_KR4Nc15.png",


    // "skills": "HTML, CSS, JS",
    // "year_of_experience": null,
    // "salary": null,
    // "description": "Attractive Salary,",
    // "categories": "IT",
    // "location": "Bangalore",
    // "interview_date": "2023-02-23",
    // "is_active": true,
    // "is_approved": true,
    // "company": 1,
    // "created_by": null

    // const [data, setData] = React.useState([
    //     {
    //         "id": 1,
    //         "name": "Moonar Family Pack",
    //         "description": "he href attribute requires a valid value to be accessible. Provide a valid, navigable address as the href value. If you cannot provide a valid href, but still need the element to resemble a link, use a button and change it with appropriate styles. Learn more: https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/anchor-is-valid.md",
    //         "logo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzK8OtocsChcOCs-vDaaKVlI1AlWjf5GbXRGOa3hZhKg&s",
    //         "location": "Moonaar",
    //     },

    // ])

    return (
        <div className="row">
            <div className="col-md-12">

                {data.length > 15 &&
                    <div className="text-center " style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
                        <a href="#" className="button large-button">Prev</a>
                        <a href="#" className="button large-button">Next</a>
                    </div>
                }
                <h1 className="text-center text-dark uppercase mb-17">{type}</h1>
                <div className="job-post-container fix mb-70">
                    {data.length > 0 ? data.map((item, index) => {
                        return (<PackageCard item={item} type={type} index={index + 1} />)
                    }) :
                        <h1></h1>
                    }
                </div>

                {/* 
                <div className="text-center " style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <a href="#" className="button large-button">Prev</a>
                    <a href="#" className="button large-button">Next</a>
                </div> */}

            </div>
        </div>
    )
}

export default PackageComponent


export const PackageCard = ({ item, type }) => {
    // "id": 1,
    // "name": "React Developer",
    // "logo": "http://localhost:8000/media/company_photo/Google__G__Logo.svg_KR4Nc15.png",


    // "skills": "HTML, CSS, JS",
    // "year_of_experience": null,
    // "salary": null,
    // "description": "Attractive Salary,",
    // "categories": "IT",
    // "location": "Bangalore",
    // "interview_date": "2023-02-23",
    // "is_active": true,
    // "is_approved": true,
    // "company": 1,
    // "created_by": null
    return (
        <div className="single-job-post fix">
            <div className="job-title col-4 pl-30">
                <span className="pull-left block mtb-17">
                    <a href="#"><img height={80} src={item.normal_image ? item.normal_image : "https://png.pngtree.com/png-vector/20190820/ourmid/pngtree-no-image-vector-illustration-isolated-png-image_1694547.jpg"} alt /></a>
                </span>
                <div className="fix pl-30 mt-29">
                    <h4 className="mb-5">{type} / {item.name}</h4>
                    <h5><a href="#">"HEADING SAMPLE"</a></h5>
                    <small>Location sample</small>
                </div>
            </div>
            <div className="address col-4 pl-50">
                <span className="mtb-30 block">DESC,</span>
            </div>
            <div className="time-payment col-2 pl-60 text-center pt-22">
                <span className="block mb-6">Skills</span>
                <Link
                    // to={`/job/${item.id}`} 
                    to={{
                        pathname: `/job/${item.id}`,
                        state: { type: type }
                    }}
                    className={`button ${item.button_color ? item.button_color : "button-red"} `}>{"View"}</Link>
            </div>
        </div>
    )
}

