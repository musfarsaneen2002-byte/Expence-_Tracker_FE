import React from 'react'

function HeadingDivider({ heading, image }) {
    return (
        <div className="row">
            <div className="col-md-12">
                <div className="section-title text-center ">
                    <h2 className="uppercase">{heading ? heading : "No Heading"}</h2>
                    <div className="separator mt-35 mb-77">
                        <span>
                            {image ?
                                <img height={20} src={image} alt />
                                : "No image"}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeadingDivider