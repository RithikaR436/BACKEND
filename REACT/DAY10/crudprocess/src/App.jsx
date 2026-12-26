
import { useState } from "react";

const App = () => {

  const [userData,setUserData] = useState({
    userName:"",
    userEmail:"",
    userAge:""
  });

  const [arr,setArr] = useState([]);

  const handleChange = (e) => {

    const copy = {...userData, [e.target.name]:e.target.value};

    setUserData(copy);

  };

  const handleClick = (e) => {

    e.preventDefault();

    const obj = {
      id:Date.now(),
      userName:userData.userName,
      userEmail:userData.userEmail,
      userAge:userData.userAge
    };

    setArr((prev)=>[...prev,obj]);

    alert("Successfully Task Added");

    setUserData({
      userName:"",
      userEmail:"",
      userAge:""
    });

  };

  return (
    <>
      <form>
        <input type="text" name="userName" placeholder="Enter Name" onChange={handleChange} value={userData.userName} />

        <input type="text" name="userEmail" placeholder="Enter Email" onChange={handleChange} value={userData.userEmail} />

        <input type="text" name="userAge" placeholder="Enter Age" onChange={handleChange} value={userData.userAge} />

        <button onClick={handleClick}>Add Task</button>
      </form>

      {arr.map((e)=>(
        <div key={e.id}>
          <p>{e.userName}</p>
          <p>{e.userEmail}</p>
          <p>{e.userAge}</p>
        </div>
      ))}

    </>
  );
};

export default App;