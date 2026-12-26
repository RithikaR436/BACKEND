import { useState } from "react";

const App = () => {

  const [userData,setUserData] = useState({
    userName:"",
    userEmail:"",
    userPassword:""
  });

  const [show,setShow] = useState(false);

  const handleChange = (e) => {

    const copy = {...userData,[e.target.name]:e.target.value};

    setUserData(copy);

  };

  const handleClick = () => {
    setShow(true);
  };

  return (
    <>
      <input
        type="text"
        name="userName"
        value={userData.userName}
        onChange={handleChange}
        placeholder="Enter Name"
      />

      <input
        type="email"
        name="userEmail"
        value={userData.userEmail}
        onChange={handleChange}
        placeholder="Enter Email"
      />

      <input
        type="password"
        name="userPassword"
        value={userData.userPassword}
        onChange={handleChange}
        placeholder="Enter Password"
      />

      <button onClick={handleClick}>Show Data</button>

      {show && (
        <div>
          <p>{userData.userName}</p>
          <p>{userData.userEmail}</p>
          <p>{userData.userPassword}</p>
        </div>
      )}
    </>
  );
};

export default App;