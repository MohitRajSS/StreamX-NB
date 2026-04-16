import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'

export class News extends Component {

    static defaultProps = {
        pageSize: 5, 
        category: 'general',
    }

    static propTypes = {
        pageSize: PropTypes.number, 
        category: PropTypes.string,
    }

    apiKey = "18d3293b11424421afddb33aaed8039f";

    constructor(){
        super();
        this.state = {
            articles: [],
            loading: false,
            page: 1,
            totalResults: 0
        }
    }

    async componentDidMount(){ 
        let url = `https://newsapi.org/v2/top-headlines/sources?category=${this.props.category}&pageSize=${this.props.pageSize}&apiKey=${this.apiKey}`;
        
        this.setState({loading: true});
        let data = await fetch(url);
        let parsedData = await data.json()
        console.log(parsedData); 

        this.setState({
            articles: parsedData.sources,   // ✅ CHANGED
            totalResults: parsedData.sources.length,
            loading: false
        })
    }

    handlePrevClick = async ()=>{
        // pagination not supported here → keep minimal (no change)
    }
    
    handleNextClick = async ()=>{
        // pagination not supported here → keep minimal (no change)
    }

    render() { 
        return (
            <div className="container my-3">
                <h1 className="text-center" style={{margin: '35px 0px'}}>
                    StreamX-NB
                </h1>

                {this.state.loading && <Spinner/>}

                <div className="row"> 
                    {!this.state.loading && this.state.articles.map((element)=>{
                        return (
                            <div className="col-md-4" key={element.id}>
                                <NewsItem 
                                    title={element.name}   // ✅ CHANGED
                                    description={element.description} 
                                    imageUrl={null} 
                                    newsUrl={element.url}
                                />
                            </div> 
                        )
                    })} 
                </div> 
            </div>
        )
    }
}

export default News