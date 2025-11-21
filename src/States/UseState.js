import React,{useState} from 'react'

const UseState = () => {
    const [count,setCount]=useState("0");
  return (
    <div>
        <h1>Use State Hook Example</h1>
        <h3>Count: {count}</h3>
      <button onClick={()=>setCount(count+1)}>Increment</button><br/>
      <input type="text" placeholder='Enter Text' onChange={(e)=>setCount(e.target.value)}/>
    </div>
  )
}

export default UseState
