import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, GithubAuthProvider, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '@/Firebase/firebase.config';
import { AuthContext } from './AuthContext.';
import useAxios from '@/Hooks/useAxios';

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const axiosInstance = useAxios();

    // const addUserOnDb = (newUser) =>{
    //     fetch('https://ai-inventory-manager-server.vercel.app/users', {
    //         method: 'POST',
    //         headers: {
    //             'content-type': 'application/json',
    //         },
    //          body: JSON.stringify(newUser)
    //     })
    //     .then(res => res.json())
    //     .then(data => {
    //         console.log(data);
    //     })
    // }


    const addUserOnDb = async(newUser) => {
    const url = '/users';

    try {
        const res = await axiosInstance.post(url, newUser);
        console.log(res.data);
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
    };

    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const signInUser = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const googleSignIn = () => {
        return signInWithPopup(auth, googleProvider);
      }

    const githubSignIn = () => {
        return signInWithPopup(auth, githubProvider);
    }

    const logoutUser = () => {
        setLoading(true);
        return signOut(auth);
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser);
            setLoading(false);
        })

        return ()=>{
            unsubscribe();
        }
    }, [])

    const authInfo = {
        user,
        setUser,
        createUser,
        signInUser,
        loading,
        googleSignIn,
        githubSignIn,
        logoutUser,
        addUserOnDb
    };

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;