
import React from "react";
import { NavLink } from "react-router-dom";
import { MdOutlineAccountBox } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
// import { IoMdKey } from "react-icons/io";
// import { FaUserPen } from "react-icons/fa6";
import { RxDashboard } from "react-icons/rx";
import { PiMusicNotesPlusBold } from "react-icons/pi";
const AdminSidebar = () => {
  return (
 
   


    <div className="flex bg-slate-600 h-[calc(100vh-70px)] sticky top-[70px]  w-[20%] px-4 py-8 shrink-0">
      <ul className="flex flex-col gap-2 ">
        <li>
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `py-2 px-4 w-[150%] rounded-lg font-semibold flex items-center gap-2  "hover:bg-blue-950" ${
                isActive && "bg-blue-600" 
              }`
            }
          >
            <span>
            <RxDashboard />
            </span>
            <span>Admin Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/add-album"
            className={(obj ) =>{
              let {isActive}=obj
               return `py-2 px-4 w-[150%] rounded-lg font-semibold flex items-center gap-2 ${
                isActive ? "bg-blue-600" : "hover:bg-blue-950"
              }`
            }}
          >
            <span>
            <PiMusicNotesPlusBold />
        
            </span>
            <span>Add Album</span>
          </NavLink>
        </li>
       
      </ul>
    </div>




    
  )
}

export default AdminSidebar