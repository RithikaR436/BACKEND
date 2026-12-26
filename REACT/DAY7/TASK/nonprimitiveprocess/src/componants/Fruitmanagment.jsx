import { useState } from "react"


const Fruitmanagment = () => {
const [fruits,setFruits] = useState([
  "Apple", "Mango", "Banana"
]);
const handleclick = () => {
  
  setFruits([...fruits, "Orange"]);
}

const handleupdate = () => {
  const copy=[...fruits];
  const updatedFruits = copy.map((e,i) =>i===1 ? "Grapes" : e);
    
  setFruits(updatedFruits);
};


const handledelete = () => {
  const copy=[...fruits];
  const updatedFruits= copy.filter((e,i) => i!==1);
  setFruits(updatedFruits);
};

return (
   <>
   {fruits.map((e,i)=>( 
      <div key={i}>
        <h1>{e}</h1>
      </div>

   ))}
   <div>
    <button className="bg-gray-500 text-white w-30 rounded-2xl p-2" onClick={handleclick}>Add Fruit</button>
    <button className="bg-gray-500 text-white w-30 rounded-2xl p-2" onClick={handleupdate}>Update Fruits</button>
    <button className="bg-gray-500 text-white w-30 rounded-2xl p-2" onClick={handledelete }>Delete Fruits</button>
   </div>
   </>
  )
}

export default Fruitmanagment