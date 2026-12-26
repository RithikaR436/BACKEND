// import { useState } from "react"

// const App = () => {
//  const[userprocess, setUserprocess] = useState({ username:" ", userage: " ",useremail: ""})
//  const[adddata, setAdddata] = useState([])

 

// const handlechange = (e) => {
//      const updateprocess ={...userprocess,[e.target.name]: e.target.value}
//      setUserprocess(updateprocess)
//     //  console.log(datas)
// }

// const handlesubmit = (e) => {
//       setAdddata(userprocess)
  
//      }  
  
//     //  const handeledit = (values,editid) =>{
//     //   setUserprocess(values)
//     //   setAdddata(editid)
//     //    }
//     //  const handeledelete =(editid)=>{
        
//     //  }
      

//   return (
//     <>
// <form  onSubmit={handlesubmit}>
//    <input type="text" name="username"  onChange={handlechange} placeholder="Enter your name" />
//    <input type="text" name="userage"  onChange={handlechange} placeholder="Enter your age" />
//    <input type="text" name="useremail"   onChange={handlechange} placeholder="Enter your email" />
//    <input type="submit" value="Adding" />
   
// </form>
//    {/* <div>
//     {adddata.map((e,i)=>{
//       <div>
//         <h1>{userprocess.username}</h1>
//         <p> {userprocess.userage}</p>
//         <p> {userprocess.useremail}</p>
//         <button onClick={()=>handeledit(e,i)}>Edit</button>
//         <button onClick={()=>handeledelete(i)}>Delete</button>
//       </div>
//     })} */}
   
//    {/* </div> */}




//     </>
//   )
// }

// export default App

import { useState } from "react";

const App = () => {

 const [myformdatas,setMyFormDatas] = useState({username:"",userage:"",useremail:""})

 const [arr,setArr] = useState([])

 const [editId,setEditId] = useState(null)

 const handleChange = (e) => {


  const updateObject = {...myformdatas,[e.target.name]:e.target.value}

  setMyFormDatas(updateObject)

  
  
   
 };


 const handleSubmit = (e) => {

  e.preventDefault()

  setArr((p)=>[...p,myformdatas])

  setMyFormDatas({userage:"",useremail:"",username:""})

  alert("Successfully Updated")

   
 };

 const editDatas = (users,editid) => {

     setMyFormDatas(users)

     setEditId(editid)
   
 };


 const handleUpdate = (e) => {

     e.preventDefault()

     setArr((p)=>[...p].map((e,i)=>i==editId?{...e,...myformdatas}:e))

     alert("Datas Updated")

     setMyFormDatas({userage:"",useremail:"",username:""})

     setEditId(null)

    

   
 };

 const deleteDatas = (userid) => {

    setArr((p)=>[...p].filter((e,i)=>i!==userid))


   
 };


  return (
    <>
      <form onSubmit={editId==null?handleSubmit:handleUpdate}>
        <input type="text"  name="username" onChange={handleChange} placeholder="Enter the Name" value={myformdatas.username} />
        <input type="text"  name="userage" onChange={handleChange} placeholder="Enter the User Age" value={myformdatas.userage} />
        <input type="text"  name="useremail" onChange={handleChange} placeholder="Enter the User Email" value={myformdatas.useremail} />
        <input type="submit" value={editId==null?"Adding":"Update"} />
      </form>


      <div>
        {arr.length==0?<p>Data Not Found</p>:arr.map((e,i)=>(
          <div>
            <h2>{e.username}</h2>
            <p>{e.userage}</p>
            <p>{e.useremail}</p>
            <button onClick={()=>editDatas(e,i)}>Edit</button>
            <button onClick={()=>deleteDatas(i)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;