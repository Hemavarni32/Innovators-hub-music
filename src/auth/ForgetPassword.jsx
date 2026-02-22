import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import  Spinner from "../helpers/Spinner";
import { sendPasswordResetEmail } from 'firebase/auth/web-extension';
import { __AUTH } from '../Backend/FirebaseConfig';
import toast from 'react-hot-toast';

const ForgetPassword = () => {
    let[email,setEmail]=useState("")
      let [isLoading, setisLoading] = useState(false);
    const handleChange=(e)=>{
        setEmail(e.target.value)
    }
    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
            await sendPasswordResetEmail(__AUTH,email)
            toast.success("Reset link is sent to your mail")

        }catch(error){
            toast.success(error.message)

        }
    }
  return (
     <section className="h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center">
          <div className="w-[30%] bg-slate-700 p-4">
            <header>
              <h1 className="text-center text-3xl">Register</h1>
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
               
                <div>
                  <button className="h-10 w-[100%] rounded-md border-2px font-semibold bg-cyan-400">
                    Reset Password
                  </button>
                </div>
                <div className="mt-2 text-center">
                  <NavLink to="/auth/register" className="text-amber-500 bg-blue-600 w-[100%] block py-2 rounded-lg font-semibold hover:bg-blue-800">
                    
                    cancel
                  </NavLink>
                </div>
               


        
                
              </form>
            </main>
          </div>
          {/* <Spinner/> */}
          {isLoading && <Spinner />}
        </section>
  
  )
}

export default ForgetPassword