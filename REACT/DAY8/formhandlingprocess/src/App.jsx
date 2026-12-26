//  import React, { useState } from 'react'

// import { useState } from "react"

// // const App = () => {
//   const[mydata, setMydata] = useState([])
//   const[myinput, setMyinput] = useState([])
//   const[editdata, setEditdata] = useState([]) 
  
//   const handlechange = (e) => {
//     setMydata(e.target.value)
//   }

//   const handleadd = () => {
  
   
//     setMyinput([...myinput, mydata])
    

//   }
//   const handledit = (data,index) => {
   
//   const newdata =(p)=>{[...p, mydata]}
//    setMydata(data)
// setEditdata(index)
//   }

//   return (
//     <>
//      <div>
//       <input type="text" onChange={handlechange} />
//       <ul>
//         {myinput.map((e,i) => (
       
//        <>
//        <li key={i}>{e}</li>
//         <button onClick={()=>handledit(e,i)}>Edit</button>
     
//         </>
          
      
//         ))}
         
//     </ul>
      
      
         
//      < button  value={mydata} onClick={handleadd}>Add the data</button> 
//      </div>

//     </>
//   )
// }

// export default App

import { useState } from "react";

const App = () => {

  const [mydata,setMyData] = useState("")
  const [fruits,setFruits] = useState([])
  const [editID,setEditID] = useState(null)

  const handleChange = (e) => {

    setMyData(e.target.value)

  };

  const handleClick = () => {

    if(mydata !== "") {

      setFruits((p)=>[...p,mydata])

      setMyData("")

    }

  };

  const handleEdit = (datas,items) => {

    setMyData(datas)
    setEditID(items)

  };

  const handleUpdate = () => {

    if(mydata !== "") {

      setFruits((p)=>[...p].map((e,i)=>i==editID?mydata:e))

      setMyData("")
      setEditID(null)

    }

  };

  const handleDelete = (items) => {

    setFruits((p)=>p.filter((e,i)=>i!==items))

  };

  return (
    <>
      <input type="text" value={mydata} onChange={handleChange} />

      {editID==null?
        <button onClick={handleClick}>Add Fruit</button>
        :
        <button onClick={handleUpdate}>Update Fruit</button>
      }

      <div>
        <ul>
          {fruits.map((e,i)=>(
            <div key={i}>
              <li>{e}</li>

              <button onClick={()=>handleEdit(e,i)}>Edit</button>

              <button onClick={()=>handleDelete(i)}>Delete</button>
            </div>
          ))}
        </ul>
      </div>
    </>
  );
};

export default App;