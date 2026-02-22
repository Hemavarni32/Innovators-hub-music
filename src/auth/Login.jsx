import React, { useContext, useState } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { GoEyeClosed } from "react-icons/go";
import { NavLink, useNavigate } from "react-router-dom";
import Spinner from "../helpers/Spinner";
import { __AUTH } from "../Backend/FirebaseConfig";
import toast from "react-hot-toast";
import { sendEmailVerification, signInWithEmailAndPassword } from "firebase/auth";
import { AuthContextAPI } from "../context/AuthContext";

const Login = () => {
  let [togglePassword, settogglePassword] = useState(false);
  let [isLoading, setisLoading] = useState(false);
  let [data, setData] = useState({
    email: "",
    password: "",
  });
  let { email, password } = data;
  let navigate = useNavigate();
   let {setAuthUser}=useContext(AuthContextAPI)

  let handleChange = (e) => {
    let value = e.target.value;
    let key = e.target.name;
    setData({ ...data, [key]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setisLoading(true);
      let obj = await signInWithEmailAndPassword(__AUTH, email, password);
      // console.log(obj);
      let { user } = obj;
      console.log(user);
      if (user.emailVerified === true) {
        toast.success("Login successful");
        setAuthUser(user)
        navigate("/");
      } else {
        toast.error("Verify your email");
        sendEmailVerification(user);
      }
    } catch (error) {
      toast.error(error.message);
    }
    finally{
      setisLoading(false)
    }
  };
  return (
    <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
      <div className="w-[30%] bg-slate-700 p-4">
        <header>
          <h1 className="text-center text-3xl">Login</h1>
        </header>
        <main className="p-2">
          <form className="flex  flex-col gap-2" onSubmit={handleSubmit}>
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

            <div>
              <button className="h-10 w-[100%] rounded-md border-2px font-semibold bg-cyan-400">
                Login
              </button>
            </div>
            <div className="mt-2 text-center">
              <span>Dont have an account?</span>
              <NavLink to="/auth/register" className="text-amber-500">
                {" "}
                Register
              </NavLink>
            </div>
            <div className="mt-1 text-center">
              <NavLink to="/auth/forget-password">Forget Password ?</NavLink>
            </div>
          </form>
        </main>
      </div>
      {/* <Spinner/> */}
      {isLoading && <Spinner />}
    </section>
  );
};

export default Login;
