import React, { useState } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { GoEyeClosed } from "react-icons/go";
import toast from "react-hot-toast";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth/cordova";
import { __AUTH } from "../Backend/FirebaseConfig";
import { updateProfile } from "firebase/auth";
import { NavLink, useNavigate } from "react-router-dom";
import Spinner from "../Helpers/Spinner";


const Register = () => {
  let [togglePassword, settogglePassword] = useState(false);
  let [toggleConfirmPassword, settoggleConfirmPassword] = useState(false);
  let navigate = useNavigate();
  let [isLoading, setisLoading] = useState(false);

  let [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  let { username, email, password, confirmPassword } = data;
  let handleChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setData({ ...data, [key]: value });
  };
  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setisLoading(true);
      if (password !== confirmPassword) {
        toast.error("Confirm Password does not match");
        setData({ ...data, confirmPassword: "" });
      } else {
        let obj = await createUserWithEmailAndPassword(__AUTH, email, password);
        let { user } = obj;

        await updateProfile(user, {
          displayName: username,
          photoURL:
            "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png",
        });
        sendEmailVerification(user);
        toast("Verification link sent");
        toast.success("User registered");
        navigate("/auth/login");
      }
    } catch (error) {
      toast.error(error.message.slice(22, error.message.length - 2));
      console.log(error.message);
    } finally {
      setisLoading(false);
    }
  };

  return (
    <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
      <div className="w-[30%] bg-slate-700 p-4">
        <header>
          <h1 className="text-center text-3xl">Register</h1>
        </header>
        <main className="p-2">
          <form className="flex  flex-col gap-2" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username" className="block text-large">
                Username
              </label>
              <input
                type="text"
                id="username"
                placeholder="enter a username"
                className="outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2"
                onChange={handleChange}
                name="username"
                value={username}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-large">
                Email
              </label>
              <input
                type="text"
                id="email"
                placeholder="enter a email"
                className="outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2"
                onChange={handleChange}
                name="email"
                value={email}
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="block text-large">
                Password
              </label>

              <input
                type={togglePassword ? "text" : "password"}
                id="password"
                placeholder="enter a password"
                className="outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2"
                onChange={handleChange}
                name="password"
                value={password}
              />
              {togglePassword ? (
                <IoEyeSharp
                  className="absolute top-9 right-4 cursor-pointer"
                  onClick={() => settogglePassword(!togglePassword)}
                />
              ) : (
                <GoEyeClosed
                  className="absolute top-9 right-4 cursor-pointer"
                  onClick={() => settogglePassword(!togglePassword)}
                />
              )}
            </div>
            <div className="relative">
              <label htmlFor="confirmPassword" className="block text-large">
                Confirm Password
              </label>
              <input
                type={toggleConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                placeholder="re-enter password"
                className="outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2"
                onChange={handleChange}
                name="confirmPassword"
                value={confirmPassword}
              />
              {toggleConfirmPassword ? (
                <IoEyeSharp
                  className="absolute top-9 right-4 cursor-pointer"
                  onClick={() =>
                    settoggleConfirmPassword(!toggleConfirmPassword)
                  }
                />
              ) : (
                <GoEyeClosed
                  className="absolute top-9 right-4 cursor-pointer"
                  onClick={() =>
                    settoggleConfirmPassword(!toggleConfirmPassword)
                  }
                />
              )}
            </div>
            <div>
              <button className="h-10 w-[100%] rounded-md border-2px font-semibold bg-cyan-400">
                Register
              </button>
            </div>
            <div className="mt-2 text-center">
              <p>Already have an account?</p>
              <NavLink to="/auth/login" className="text-red-500">
                Login
              </NavLink>
            </div>
          </form>
        </main>
      </div>
      {/* <Spinner/> */}
      {isLoading && <Spinner />}
    </section>
  );
};

export default Register;
