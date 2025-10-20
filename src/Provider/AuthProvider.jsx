import React, { Children, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../Firebase/Firebase.config';

const AuthProvider = ({children}) => {
  const [user,setUser]=useState(null);

  const createUserWithEmailAndPassWordFunc=(email,password)=>{
    return  createUserWithEmailAndPassword(auth,email,password);
  };

  const signInWithEmailAndPasswordFunc=(email,password)=>{
    return signInWithEmailAndPassword(auth,email,password);
  };

  const authInfo={
    user,
    setUser,
    createUserWithEmailAndPassWordFunc,
    signInWithEmailAndPasswordFunc
  }

  return  <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;