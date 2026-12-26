import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <>
     <div className="flex justify-center gap-15 shadow bg-gray-200 p-4">
        <Link className="text-blue-900 hover:text-purple-800" to="/">Fruit Management</Link>
        <Link className="text-blue-900 hover:text-purple-800" to="/numbermanagement">Number Management</Link>
        <Link className="text-blue-900 hover:text-purple-800" to="/shoppinglist">Shopping List</Link>
        <Link className="text-blue-900 hover:text-purple-800" to="/ecommerceshoppingcart">Ecommerce Shopping Cart</Link>
        <Link className="text-blue-900 hover:text-purple-800" to="/employeemanagementsystem">Employee Management System</Link>
        <Link className="text-blue-900 hover:text-purple-800 " to="/employeeprofileeditor">Employee Profile Editor</Link>
        <Link className="text-blue-900 hover:text-purple-800" to="/productmanagement">Product Management</Link>
        <Link className="text-blue-900 hover:text-purple-800" to="/studentmanagementsystem">Student Management System</Link>
        <Link className="text-blue-900 hover:text-purple-800" to="/userprofilemanagement">User Profile Management</Link>
     </div>

    </>
  )
}

export default Navbar