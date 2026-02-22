import React from "react";
import { NavLink } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";

const Sidebar = () => {
  return (
    <div className="flex bg-slate-600 h-[calc(100vh-70px)] sticky top-[70px]  w-[20%] px-4 py-8 shrink-0">
      <ul className="flex flex-col gap-2 ">
        <li>
          <NavLink
            to="/"
            end
            className={(obj) => {
              let { isActive } = obj;

              return `py-2 px-4 w-[100%] rounded-lg font-semibold flex items-center gap-2  "hover:bg-blue-950 w-" ${
                isActive && "bg-blue-600"
              }`;
            }}
          >
            <span>
              <RxDashboard />
            </span>
            <span> Dashboard</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
