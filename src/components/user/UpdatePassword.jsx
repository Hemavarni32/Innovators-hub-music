import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { sendPasswordResetEmail } from 'firebase/auth';
import toast from 'react-hot-toast';
// import Spinner from "../../helpers/Spinner";  
import { __AUTH } from "../../Backend/FirebaseConfig";  // Ensure __AUTH is properly initialized

const UpdatePassword = () => {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setEmail(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await sendPasswordResetEmail(__AUTH, email);
            toast.success("Reset link sent to your email");
        } catch (error) {
            console.error("Password reset error:", error);
            toast.error("Failed to send reset link. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="min-h-screen w-full bg-slate-900 flex justify-center items-center">
            <div className="w-[90%] sm:w-[50%] md:w-[30%] bg-slate-700 p-6 rounded-lg shadow-lg">
                <header>
                    <h1 className="text-center text-3xl text-white font-bold">Update Password</h1>
                </header>
                <main className="p-2">
                    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-lg text-white">Email</label>
                            <input
                                type="email"
                                id="email"
                                placeholder="Enter your email"
                                className="outline-none border w-full py-2 my-1 rounded-md pl-2 text-black"
                                onChange={handleChange}
                                value={email}
                                required
                            />
                        </div>
                        <div>
                            <button 
                                type="submit"
                                className="h-10 w-full rounded-md font-semibold bg-cyan-400 hover:bg-cyan-500 transition disabled:bg-gray-500 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                {isLoading ? "Sending..." : "Update Password"}
                            </button>
                        </div>
                        <div className="mt-2 text-center">
                            <NavLink 
                                to="/auth/register" 
                                className="text-amber-500 bg-blue-600 w-full block py-2 rounded-lg font-semibold hover:bg-blue-800 transition"
                            >
                                Cancel
                            </NavLink>
                        </div>
                    </form>
                </main>
            </div>
            {/* {isLoading && <Spinner />} */}
        </section>
    );
};

export default UpdatePassword;
