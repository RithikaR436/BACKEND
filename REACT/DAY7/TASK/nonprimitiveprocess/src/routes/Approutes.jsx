import { Route, Routes } from "react-router-dom";
import Fruitmanagement from "../componants/Fruitmanagment";
import NumberManagement from "../componants/NumberManagement";
import Shoppinglist from "../componants/Shoppinglist";

import EcommerceShoppingCart from "../componants/EcommerceShoppingCart";    
import EmployeeManagementSystem from "../componants/EmployeeManagementSystem";
import EmployeeProfileEditor from "../componants/EmployeeProfileEditor";
import Productmanagement from "../componants/Productmanagement";
import StudentManagemntSystem from "../componants/StudentManagemntSystem";
import UserProfileManagement from "../componants/UserProfileManagement";

const Approutes = () => {
  return (
    <>
  
    <Routes>
      <Route path="/" element={<Fruitmanagement />} />
      <Route path="/numbermanagement" element={<NumberManagement />} />
      <Route path="/shoppinglist" element={<Shoppinglist />} />
      <Route path="/ecommerceshoppingcart" element={<EcommerceShoppingCart />} />
      <Route path="/employeemanagementsystem" element={<EmployeeManagementSystem />} />
      <Route path="/employeeprofileeditor" element={<EmployeeProfileEditor />} />       
      <Route path="/productmanagement" element={<Productmanagement />} />
      <Route path="/studentmanagementsystem" element={<StudentManagemntSystem />} />
      <Route path="/userprofilemanagement" element={<UserProfileManagement />} /> 
    </Routes>
    </>
  )
}

export default Approutes