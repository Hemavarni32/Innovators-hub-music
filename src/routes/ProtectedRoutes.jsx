import React, { useContext } from 'react'
import { AuthContextAPI } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoutes = (props) => {
    let{authUser}=useContext(AuthContextAPI)
    if(!authUser){
        return<Navigate to="/auth/login"/>

    }else{
        return props.children
    }
  

}

export default ProtectedRoutes