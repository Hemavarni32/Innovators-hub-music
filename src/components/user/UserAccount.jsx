import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import toast from "react-hot-toast";
import { deleteUser } from "firebase/auth";
import { AuthContextAPI } from "../../context/AuthContext";
import { UserContextAPI } from "../../context/UserContext";

const UserAccount = () => {
 
  let {userProfile,isLoading}=useContext(UserContextAPI)
  let { authUser } = useContext(AuthContextAPI);

  const handleDeleteAccount = async () => {
    if (!authUser) {
      toast.error("No user logged in");
      return;
    }

    try {
      await deleteUser(authUser);
      toast.success("Account deleted successfully");
    } catch (error) {
      if (error.code === "auth/requires-recent-login") {
        toast.error("Please re-login to delete your account");
      } else {
        toast.error(error.message);
      }
    }
  };

  return (
    <section className="h-[100%] w-[100%] flex justify-center items-center">
    <article className="min-h-[300px] w-[40%] bg-slate-900 rounded-xl p-4">
      <header className="h-[110px] w-[100%] bg-slate-700 rounded-t-xl flex flex-col items-center">

    
          <img
            src={authUser?.photoURL}
            alt="profilePhoto"
            className="h-28 w-28 -mt-16 rounded-full"
          />
          <h2>{authUser?.displayName}</h2>
          <h2>{authUser?.email}</h2>
        </header>
        {userProfile ? (
          <div className="mt-2">
          <h2 className="text-indigo-700 text-xl">Personal Info</h2>
          <article className="flex flex-wrap gap-2">
            <div className="w-[48%] bg-slate-700 px-4 py-2 rounded-lg">

                <h3>Phone Number</h3>
                <p>{userProfile?.phoneNumber}</p>
              </div>
              <div className="w-[48%] bg-slate-700 px-4 py-2 rounded-lg">

                <h3>Date Of Birth</h3>
                <p>{userProfile?.dateOfBirth}</p>
              </div>
              <div className="w-[48%] bg-slate-700 px-4 py-2 rounded-lg">

                <h3>Languages</h3>
                <p>{userProfile?.languages}</p>
              </div>
              <div className="w-[48%] bg-slate-700 px-4 py-2 rounded-lg">

                <h3>Gender</h3>
                <p>{userProfile?.gender}</p>
              </div>
              <div className="w-[100%] bg-slate-700 px-4 py-2 rounded-lg">

                <h3>Address</h3>
                <p>{userProfile?.address}</p>
              </div>
            </article>
          </div>
        ) : (
          <div className="h-[150px] w-[100%] flex items-center justify-center flex-col gap-4">
            <h2 className="text-lg">User Data Not Present</h2>
            <NavLink
              to="/user-profile/update-profile"
              className="px-4 py-2 bg-blue-600 rounded-lg"
            >
              Add User Data
            </NavLink>
            <NavLink
              to="/auth/login"
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-800"
              onClick={handleDeleteAccount}
            >
              Delete Account
            </NavLink>
          </div>
        )}
      </article>
      {isLoading && <Spinner/>}
    </section>
  );
};

export default UserAccount;