import React, { Component } from 'react'
import axios from 'axios'

 class GetData extends Component {

    constructor(props) {
      super(props)
    
      this.state = {
         posts:[]
      }
    }

    getAllData=()=>{
        axios.get('https://jsonplaceholder.typicode.com/posts')
        .then(response=>{
            console.log(response.data);
            this.setState({
                posts:response.data
            })
        })
        .catch(error=>{
            console.log(error);
        }
        )
    }
    
  render() {
    return (
      <div>
        {
        this.state.posts.map(post=><div key={post.id}>{post.title}</div>)
        }
        <button onClick={this.getAllData}>GetData</button>
      </div>
    )
  }
}

export default GetData

