



// 1.task

// import {  useEffect, useState } from "react"

// const App = () => {
//   const[count,setCount]=useState(0)
  
// useEffect(() => { 
//   setCount (count + 1)
//   // console.log("Count value:", count); 
// },[count]);

//   return (
//     <>
//     <h1>{count}</h1>
//     </>
//   )
// }

// export default App



// 2.task
//   import {useEffect,useState} from "react"
 
// const App = () => {
//   const[count,setCount]=useState(0)
   
//    useEffect(() => { console.log("Count value:", count); }); 

//   const handleclick=()=>{
//      setCount(count+1)
//   }

//   return (
//     <>
//     <h1>{count}</h1>
//     <button onClick={handleclick}>count</button>
//     </>
//   )
// }

// export default App



// 3.task
import { useEffect,useState} from "react"

const App = () => {

  const[count,setCount]=useState(0)
  const[time,setTime]=useState()
  useEffect(()=>{
     setInterval(()=>{
    setCount((P)=>P+1)
     },1000)
     return()=>{
     setTime(clearInterval(time)) 
     }
},[])

  return (
   <>
   <h1>{count}</h1>
   </>
  )
}

export default App