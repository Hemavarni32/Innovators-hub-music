import React from "react";
import { NavLink } from "react-router-dom";
import { MdOutlineAccountBox } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { IoMdKey } from "react-icons/io";
import { FaUserPen } from "react-icons/fa6";

const UserSidebar = () => {
  return (
    <div className="flex bg-slate-600 h-[100%] w-[20%] px-4 py-8 shrink-0">
      <ul className="flex flex-col gap-2 ">
        <li>
          <NavLink
            to="/user-profile"
            end
            className={({ isActive }) =>
              `py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2  "hover:bg-blue-950" ${
                isActive && "bg-blue-600" 
              }`
            }
          >
            <span>
              <MdOutlineAccountBox />
            </span>
            <span> My Account</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-picture"
            className={(obj ) =>{
              let {isActive}=obj
               return `py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 ${
                isActive ? "bg-blue-600" : "hover:bg-blue-950"
              }`
            }}
          >
            <span>
              <FaUserPen />
            </span>
            <span>Update Picture</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-password"
            className={({ isActive }) =>
              `py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 ${
                isActive ? "bg-blue-600" : "hover:bg-blue-950"
              }`
            }
          >
            <span>
              <IoMdKey />
            </span>
            <span>Update Password</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/update-profile"
            className={({ isActive }) =>
              `py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 ${
                isActive ? "bg-blue-600" : "hover:bg-blue-950"
              }`
            }
          >
            <span>
              <CgProfile />
            </span>
            <span>Update Profile</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user-profile/delete-user"
            className={({ isActive }) =>
              `py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2 ${
                isActive ? "bg-blue-600" : "hover:bg-blue-950"
              }`
            }
          >
            <span>
              <CgProfile />
            </span>
            <span>Delete User</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default UserSidebar;
