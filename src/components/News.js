import React, { useEffect,useState } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from "react-infinite-scroll-component";


const News = (props)=> {

  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  
 

  const capitalizeFirstLetter = (string)=> {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }
  
  

  // async function is waiting for resolving some promises  

  const updateNews = async() =>
  {
    props.setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=84947eb90b6a40ce9192abb920f24cfd&page=${page}&pageSize=${props.pageSize}`;
    
    setLoading(true);
    let data = await fetch(url);
    props.setProgress(30);
    let parsedData = await data.json();
    props.setProgress(70);
    console.log(parsedData);
    setArticles(parsedData.articles)
    setTotalResults(parsedData.totalResults)
    setLoading(false)
    
    props.setProgress(100);
  }

  useEffect(()=>{
    document.title = `${capitalizeFirstLetter(props.category)} - NewsMonkey`;
    updateNews();
  },[])

  //async componentDidMount(){
    // let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=84947eb90b6a40ce9192abb920f24cfd&page=1&pageSize=${props.pageSize}`;
    // setState({loading:true});
    // let data = await fetch(url);
    // let parsedData = await data.json();
    // console.log(parsedData);
    // setState({
    //   articles : parsedData.articles, 
    //   totalResults : parsedData.totalResults,
    //   loading : false
    // });
    //updateNews();
  //}

  const handlePreviousClick = async ()=>{
    console.log("Previous");
    // let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=84947eb90b6a40ce9192abb920f24cfd&page=${page - 1}&pageSize=${props.pageSize}`;
    // setState({loading:true});
    // let data = await fetch(url);
    // let parsedData = await data.json();
    // console.log(parsedData);
    // setState({
    //   page : page - 1,
    //   articles : parsedData.articles,
    //   loading : false
    // })
    setPage(page-1)
    updateNews();
  }

  const handleNextClick = async ()=>{
    console.log("Next");
    // if(!(page + 1 > Math.ceil(totalResults/props.pageSize))){

    //   setState({loading:true});
    //   let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=84947eb90b6a40ce9192abb920f24cfd&page=${page + 1}&pageSize=${props.pageSize}`;
    //   let data = await fetch(url);
    //   let parsedData = await data.json();
    //   console.log(parsedData);
    //   setState({
    //     page : page + 1,
    //     articles : parsedData.articles,
    //     loading : false
    //   })
    // }
    setPage(page+1)
    updateNews();
  }

  const fetchMoreData = async() => {
      const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=84947eb90b6a40ce9192abb920f24cfd&page=${page+1}&pageSize=${props.pageSize}`;
      setPage(page+1);
      let data = await fetch(url);
      let parsedData = await data.json();
      console.log(parsedData);
      setArticles(articles.concat(parsedData.articles))
      setTotalResults(parsedData.totalResults)
      

  };

    return (
      <>
        <h2 className="text-center" style={{marginTop:'80px'}}>NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines</h2>
        {loading && <Spinner/>}
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<Spinner/>}>
          <div className="container">

          
            <div className="row">
            {
              articles.map((element)=>{
                return <div className="col-md-4" key={element.url}>
                  <NewsItem title={element.title?element.title.slice(0, 45):""} description={element.description?element.description.slice(0, 88):""} 
                  imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/>
                </div>
              })
            /* {!loading && articles.map((element)=>{
                return <div className="col-md-4" key={element.url}>
                  <NewsItem title={element.title?element.title.slice(0, 45):""} description={element.description?element.description.slice(0, 88):""} 
                  imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name}/>
                </div>
            })}          */}
            </div>
          </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between">
          <button disabled={page<=1} type="button" className="btn btn-dark" onClick ={handlePreviousClick}> &larr; Previous</button>
          <button disabled={page + 1 > Math.ceil(totalResults/props.pageSize)} type="button" className="btn btn-dark" onClick ={handleNextClick}>Next &rarr; </button>
        </div> */}
      </>
    )
  
}

News.defaultProps = {
  country : 'us',
  pageSize : 6,
  category : 'general'
}

News.propsTypes = {
  country : PropTypes.string,
  pageSize : PropTypes.number,
  category : PropTypes.string
}

export default News
