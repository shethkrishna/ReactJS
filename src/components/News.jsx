import React, { useState, useEffect } from 'react'
import NewsItems from './NewsItems'
import Spinner from './Spinner';
import InfiniteScroll from 'react-infinite-scroll-component'
function News(props) {
    let [articles, setArticles] = useState([])
    let [loading, setLoading] = useState(false);
    let [page, setPage] = useState(1);
    let [totalResults, setTotalResults] = useState(0);
  

    const pageSize = props.pageSize;
    const fetchMoreData = () => {
        setPage(prevPage => prevPage + 1);

    };
    useEffect(() => {
        props.setProgress(0);
        setLoading(true);
        // fetch(`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=72369b6020f8434fb27e0bfbc24b5e6e&page=${page}&pageSize=${pageSize}`)
        fetch(`https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=7969e1754e0a457dad8e776ff0f93d98&page=${page}&pageSize=${pageSize}`)
            .then(response => response.json())
            .then(data => {
                setArticles(data.articles || []);
                setTotalResults(data.totalResults || 0);
                console.log('Fetched Articles:', data.articles);
                console.log('Total Results:', data.totalResults);

            })
            .catch(error => {
                console.error('Error fetching news:', error);
            })
            .finally(() => {
                setLoading(false); // ✅ now works correctly
            });
            props.setProgress(100);
        document.title = `${props.category} News`
    }, [page, props.category, props.country, pageSize]);


    console.log("category", props.category, page)
    const totalPages = Math.ceil(totalResults / pageSize);

    function handleNextPage() {
        if (page < totalPages) {
            setPage(prev => prev + 1);

        }

    }

    function handlePrevPage() {
        if (page > 1) {
            setPage(prev => prev - 1);
        }

    }
    return (
        <>
            <div className='container my-3'>
                <h1 className="text-center"> Top Headlines News - {props.category}</h1>
                {/* {loading && <Spinner />} */}
                <InfiniteScroll
                    dataLength={articles.length}
                    next={fetchMoreData}
                    style={{ display: 'flex', flexDirection: 'column-reverse' }} //To put endMessage and loader to the top.
                    inverse={true} //
                    hasMore={articles.length !== totalResults}
                    loader={<Spinner />}
                    scrollableTarget="scrollableDiv"
                >
                    <div className="row">
                        {!loading && articles.length === 0 && (
                            <p className="text-center">No articles found on this page.</p>
                        )}
                        {!loading && articles.map((element) => (
                            <div className="col-lg-4 col-md-6 col-12 my-3" key={element.url}>
                                <NewsItems
                                    title={element.title ? element.title.slice(0, 45) : "No title"}
                                    description={element.description ? element.description.slice(0, 88) : "No description"}
                                    imageurl={element.urlToImage ? element.urlToImage : "https://images.hindustantimes.com/auto/img/2023/10/30/550x309/Hyundai_Elantra_1698656268850_1698656271962_1698656271962.jpg"}
                                    newsurl={element.url}
                                    author={element.author}
                                    date={element.publishedAt}
                                    source={element.source.name}
                                />
                            </div>
                        ))}
                    </div>
                </InfiniteScroll>
            </div>
            <div className='container d-flex justify-content-between my-5'>
                <button disabled={page <= 1} className='btn btn-dark' onClick={handlePrevPage}>&larr; Previous</button>
                <button disabled={page >= totalPages} className='btn btn-dark' onClick={handleNextPage}>Next &rarr;</button>
            </div>
        </>
    )
}

export default News
