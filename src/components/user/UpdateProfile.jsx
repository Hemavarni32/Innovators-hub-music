import React, { useContext, useState } from "react";
import { AuthContextAPI } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { doc, setDoc } from "firebase/firestore";
import { __DB } from "../../Backend/FirebaseConfig";
import { useNavigate } from "react-router-dom";
import Spinner from "../../Helpers/Spinner";

const UpdateProfile = () => {
  let { authUser } = useContext(AuthContextAPI);
  let [isLoading, setIsLoading] = useState(false);
  let navigate = useNavigate();
  let [data, setData] = useState({
    phoneNo: "",
    dob: "",
    languages: "",
    gender: "",
    address: "",
  });

  let { phoneNo, dob, languages, gender, address } = data;

  let handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let { displayName, email, photoURL, uid } = authUser;
    let payload = {
      name: displayName,
      email: email,
      photo: photoURL,
      id: uid,
      phoneNumber: phoneNo,
      dateOfBirth: dob,
      gender: gender,
      languages: languages,
      address: address,
      role: "user",
    };
    try {
      setIsLoading(true);
      const userCollectionRef = doc(__DB, "user_profile", uid);
      await setDoc(userCollectionRef, payload, { merge: true });
      toast.success("Details Added Successfully");
      navigate("/user-profile"); // Navigate after success
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="h-[100%] w-[100%] flex justify-center items-center">
      <article className="min-h-[400px] w-[60%] bg-slate-900 rounded-xl p-4">
        <h2 className="text-center text-2xl">Upload Profile Data</h2>
        <form className="flex flex-col gap-4 mt-8" onSubmit={handleSubmit}>
          <article className="flex gap-5">
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="phoneNo" className="block text-[18px]">Phone Number</label>
              <input
                type="tel"
                id="phoneNo"
                placeholder="Enter Phone Number"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                onChange={handleChange}
                name="phoneNo"
                value={phoneNo}
              />
            </div>

            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="dob" className="block text-[18px]">Date Of Birth</label>
              <input
                type="date"
                id="dob"
                placeholder="Enter Date of Birth"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                onChange={handleChange}
                name="dob"
                value={dob}
              />
            </div>
          </article>

          <article className="flex gap-5">
            <div className="flex flex-col gap-2 w-[48%]">
              <label htmlFor="languages" className="block text-[18px]">Languages</label>
              <input
                type="text"
                id="languages"
                placeholder="Enter Languages Known"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                onChange={handleChange}
                name="languages"
                value={languages}
              />
            </div>

            <div className="flex flex-col gap-2 w-[48%]">
              <label className="block text-[18px]">Gender</label>
              <div className="flex gap-2 font-semibold text-lg">
                <input
                  type="radio"
                  onChange={handleChange}
                  name="gender"
                  value="male"
                  checked={gender === "male"}
                />
                <span>Male</span>
                <input
                  type="radio"
                  onChange={handleChange}
                  name="gender"
                  value="female"
                  checked={gender === "female"}
                />
                <span>Female</span>
                <input
                  type="radio"
                  onChange={handleChange}
                  name="gender"
                  value="others"
                  checked={gender === "others"}
                />
                <span>Others</span>
              </div>
            </div>
          </article>

          <article>
            <div className="flex flex-col gap-2 w-[100%]">
              <label htmlFor="address" className="block text-[18px]">Address</label>
              <textarea
                id="address"
                placeholder="Enter Address"
                className="px-4 py-2 outline-none rounded-lg bg-white text-black"
                onChange={handleChange}
                name="address"
                value={address}
              ></textarea>
            </div>
          </article>

          <article className="mt-1 text-center">
            <button
              type="submit"
              className="py-2 w-[100%] text-lg bg-blue-600 cursor-pointer rounded-lg hover:bg-blue-800 block font-semibold"
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Submit"}
            </button>
          </article>
        </form>
      </article>
      {isLoading && <Spinner />}
    </section>
  );
};

export default UpdateProfile;
