import React,{ useEffect} from 'react'
import { useState } from 'react'
import axios from 'axios'
function App() {
  const [state,setState]= useState([])
  useEffect(()=>{
    axios.get('https://dummyjson.com/products')

    .then((res)=>{
      console.log(res.data.products);
      setState(res.data.products)
      
    }).catch((err)=>{
      console.log(err);
      
    })
  },[])
  return (
    <div>
      <>
{state.map((dt,i)=>(
  <div key={i}>
    {dt.title}
    <h1>{dt.price}</h1>
<h4>{dt.category}</h4>
<p>{dt.description}</p>
  </div>
))}

      </>
    </div>
  )
}

export default App
