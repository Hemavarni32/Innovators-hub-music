import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthContextAPI } from "../../context/AuthContext";
import { updateProfile } from "firebase/auth";

const UpdatePicture = () => {
  let [picture, setPicture] = useState(null);
  let [preview, setPreview] = useState(null);
  let { authUser } = useContext(AuthContextAPI);
  let navigate = useNavigate();
  const handleChange = (e) => {
    console.dir(e.target.files[0]);
    // details of file will display in console
    let file = e.target.files[0];
    setPicture(file);
    if (file) {
      // to display the profile on the UI
      let url = URL.createObjectURL(file);
      console.log(url);
      setPreview(url);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!picture) {
        toast.error("Select a photo");
        return;
      } else {
        const data = new FormData();
        data.append("file", picture);
        data.append("upload_preset", "Innovators hub music");
        let response = await fetch(
          "https://api.cloudinary.com/v1_1/dfkemypki/image/upload",
          {
            method: "POST",
            body: data,
          }
        );
        let result = await response.json();
        console.log(result);
        await updateProfile(authUser, { photoURL: result.url });
        toast.success("photo updated");
        navigate("/user-profile");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <section className="h-[100%] w-[100%]  flex items-center justify-center">
      <article className=" min-h-[300px] w-[40%] bg-slate-900 rounded-xl p-4">
        <h2 className="text-center text-2xl">Upload profile picture</h2>
        <form className="flex flex-col gap-4 mt-4" onSubmit={handleSubmit}>
          <div className="w-32 h-32 m-auto bg-gray-700 rounded-full ">
            {preview ? (
              <img
                src={preview}
                alt=""
                className="h-[100%] w-[100%] rounded-full"
              />
            ) : (
              <div className="h-[100%] w-[100%]  flex items-center justify-center rounded-full ">
                No file selected
              </div>
            )}
          </div>

          <label
            htmlFor="picture"
            className="block py-2 w-[100%] rounded-lg  text-center border-2 border-dotted "
            accept="image/*"
          >
            Select a photo
          </label>
          <input
            type="file"
            id="picture"
            className="hidden"
            onChange={handleChange}
          />
          <button className="rounded-lg bg-blue-400 text-center hover:bg-blue-600 py-2 w-[100%] cursor-pointer">
            Upload Photo
          </button>
        </form>
      </article>
    </section>
  );
};

export default UpdatePicture;
