import React from 'react'
import { NavLink, useNavigate } from "react-router-dom";

const PageNotFound = () => {
   let navigate = useNavigate();
  // return(
  
  //   <div className=' flex justify-center items-center h-screen w-[full] ml-[350px]'>
      
  //     <video  controls autoPlay loop>
  //     <source src="https://v.ftcdn.net/05/91/55/18/700_F_591551858_Ib9EN7JX9gk2GswxSxmvP2eWBXvNqFd1_ST.mp4" type="video/mp4"  />Video

  //    </video>
  //   </div>
    
  // )
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0B0A0D] text-[#1F598C]">
      
      {/* Skewed Wrapper */}
      <div className="flex flex-col items-center transform skew-x-[-10deg] skew-y-[10deg] scale-110 animate-[anim_14s_infinite]">
        
        {/* 404 Text */}
        <div className="text-[13rem] font-['Special Elite']">
          404
        </div>
      </div>

      {/* Action Section */}
      <div className="fixed bottom-8 w-full flex justify-center items-center text-[#F21905]">
        <p className="text-xl">Unfortunately, this page is not available at the moment</p>
        {/* <button className="ml-6 px-6 py-3 bg-[#1F598C] text-[#F21905] text-[1.2rem] border-none cursor-pointer">
          Home
        </button> */}
        <NavLink to="/" className="text-red-500 curdor-pointer border-none bg-[#1F598C] ml-6 px-6 py-3">
                Home
              </NavLink>
      </div>
    </div>
  );
};



export default PageNotFound