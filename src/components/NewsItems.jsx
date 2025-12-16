import React from 'react'

function NewsItems(props) {
    let { title, description, imageurl, newsurl, author, date, source } = props;

    return (
        <div className="my-3">
            <div className="card">
                <span className="position-absolute top-0 translate-middle badge rounded-pill bg-danger" style={{zIndex: '1', left: '90%'}}>
                    {source}
                </span>
                <img src={!imageurl ? "https://media-cldnry.s-nbcnews.com/image/upload/t_nbcnews-fp-1200-630,f_auto,q_auto:best/rockcms/2025-05/250526-Lumbee-RS-7ba21d.jpg" : imageurl} className="card-img-top" alt="No image" />
                <div className="card-body">
                    <h5 className="card-title"> {title}...
                    </h5>
                    <p className="card-text">{description}...</p>
                    <p className="card-text"><small className="text-body-secondary">By {!author ? "unknown" : author} on {new Date(date).toGMTString()}</small></p>
                    <a href={newsurl} target="_blank" className="btn btn-sm btn-dark">Read More</a>
                </div>
            </div>

        </div >
    )
}

export default NewsItems
