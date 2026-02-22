import React, { createContext, useContext, useEffect, useState } from "react";
import { __DB } from "../Backend/FirebaseConfig";
import { doc, onSnapshot } from "firebase/firestore";
import { AuthContextAPI } from "./AuthContext";

export let UserContextAPI = createContext();

let UserProvider = (props) => {
  let { authUser } = useContext(AuthContextAPI);

  let [userProfile, setUserProfile] = useState(null);
  let [isloading, setIsLoading] = useState(true);
  useEffect(() => {
    let fetchProfile = () => {
      let user_collection = doc(__DB, "user_profile", authUser?.uid);
      onSnapshot(user_collection, (data) => {
        // console.log(data.data());
        setUserProfile(data.data());
      });
    };
    if (authUser) {
      fetchProfile();
    }
    else{
      setIsLoading(false)
    }
  }, [authUser]);
  return (
    <UserContextAPI.Provider value={{ userProfile }}>
      {props.children}
    </UserContextAPI.Provider>
  );
};
export default UserProvider;
