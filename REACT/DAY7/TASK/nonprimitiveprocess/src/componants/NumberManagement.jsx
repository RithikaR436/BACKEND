
import { useState } from "react";

const NumberManagement = () => {

  const [numbers, setNumbers] = useState([10, 20, 30, 40, 50]);

  // Add
  const handleAdd = () => {
    setNumbers([...numbers, 60]);
  };

  // Increase
  const handleIncrease = () => {
    setNumbers(numbers.map(num => num + 10));
  };

  // Update
  const handleUpdate = () => {
    setNumbers(numbers.map(num => num === 20 ? 100 : num));
  };

  // Delete Even
  const handleDelete = () => {
    setNumbers(numbers.filter(num => num % 2 !== 0));
  };

  // Sum
  const handleSum = () => {
    const total = numbers.reduce((a, b) => a + b, 0);
    alert(total);
  };

  // Reset
  const handleReset = () => {
    setNumbers([10, 20, 30, 40, 50]);
  };

  return (
    <>
      <h1>Number Management</h1>

      {numbers.map((num, index) => (
        <h3 key={index}>{num}</h3>
      ))}

      <button clasonClick={handleAdd}>Add</button>
      <button onClick={handleIncrease}>Increase</button>
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete Even</button>
      <button onClick={handleSum}>Sum</button>
      <button onClick={handleReset}>Reset</button>
    </>
  );
};

export default NumberManagement;
