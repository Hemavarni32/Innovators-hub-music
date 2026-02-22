import { deleteUser } from "firebase/auth";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { AuthContextAPI } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import { deleteDoc, doc } from "firebase/firestore";
import { __DB } from "../../Backend/FirebaseConfig";
import { UserContextAPI } from "../../Context/UserContext";
import Spinner from "../../Helpers/Spinner";

const DeleteUser = () => {
  let { authUser } = useContext( AuthContextAPI);
  let { isLoading } = useContext(UserContextAPI);
  let [text, setText] = useState("");
  let navigate = useNavigate();
  console.log("Is Loading:", isLoading);
  let handleChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (text.trim().toLowerCase() === "delete account") {
        let user_collection = doc(__DB, "user_profile", authUser?.uid);
        await deleteDoc(user_collection);
        await deleteUser(authUser);
        toast.success("Account deleted successfully");
        navigate("/auth/register");
      } else {
        toast.error("Invalid Input");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="h-[100%] w-[100%] flex justify-center items-center">
      <article className="min-h-[300px] w-[40%] bg-slate-900 rounded-xl p-4">
        <h2 className="text-center text-2xl">Delete Account</h2>
        <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
          <div>
            <h3>Are you sure you want to delete the account?</h3>
            <h3>If yes, enter "Delete Account"!</h3>
          </div>
          <input
            type="text"
            id="DeleteAccount"
            placeholder="Delete Account"
            className="px-4 py-2 outline-none rounded-lg bg-white text-black"
            value={text}
            onChange={handleChange}
          />
          <button
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-800"
            type="submit"
          >
            Delete Account
          </button>
        </form>
      </article>
      {isLoading && <Spinner />}
    </section>
  );
};

export default DeleteUser;