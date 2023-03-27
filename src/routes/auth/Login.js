import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import React, { useState } from 'react'
import { auth, db } from "../../config/firebase";
import { toast } from 'react-toastify';
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";

function Login()
{
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")

    const router = useNavigate()
    const provider = new GoogleAuthProvider();

    const registerWithGoogle = async () =>
    {
        const res = await signInWithPopup(auth, provider)
        const docRef = doc(db, "users", res.user.uid);
        const docSnap = await getDoc(docRef)
        if (docSnap.exists())
        {
            localStorage.setItem("user", JSON.stringify(docSnap.data()))
            router("/")
            console.log(docSnap.data());

        } else
        {

            // doc.data() will be undefined in this case
            const res1 = await setDoc(doc(db, "users", res.user.uid), {
                name: res.user.displayName,
                email: res.user.email,
                photo: res.user.photoURL,
                id: res.user.uid,
                phone: res.user.phoneNumber,
                provider: res?.user?.providerId,
            });
            const docRef = doc(db, "users", res1.user.uid);
            const docSnap = await getDoc(docRef)
            localStorage.setItem("user", JSON.stringify(docSnap.data()))
        }

    }
    const signin = async () =>
    {
        try
        {

            const res = await signInWithEmailAndPassword(auth, email, password)
            const docRef = doc(db, "users", res.user.uid);
            const docSnap = await getDoc(docRef)
            console.log(docSnap.data());

            if (docSnap.exists())
            {
                localStorage.setItem("user", JSON.stringify(docSnap.data()))

            } else
            {
                // doc.data() will be undefined in this case
                toast.error("No such document!");
            }

            router("/")
            // toast.success("Signed In Succesfully")

        } catch (error)
        {
            toast.error(error.message)
        }
    }
    return (
        <div className="flex flex-col items-center justify-items-center mt-20 p-5">


            <div className="mx-auto p-5 rounded-lg my-auto border-2 border-gray-500">
                <div className="flex flex-col items-center mb-2">

                    <img src="https://thumbs.dreamstime.com/b/protection-shield-security-lock-safety-vector-icon-symbol-147431951.jpg" className="h-20 rounded-lg justify-self-center" alt="" />
                </div>
                <h1 className="text-3xl font-bold text-center mb-2">Login</h1>

                <div>
                    <span className="font-semibold  w-full">Enter Email:-</span>
                    <input value={ email } onChange={ e => setemail(e.target.value) } type="text" className="input w-full outline-none my-2 text-black" placeholder="Enter Email" />
                </div>
                <div>
                    <span className="font-semibold  w-full">Enter Password:-</span>
                    <input value={ password } onChange={ e => setpassword(e.target.value) } type="password" className="input w-full outline-none my-2 text-black" placeholder="Enter Password" />
                </div>

                <div>
                    <button onClick={ () => signin() } className="button bg-pink-600 hover:bg-pink-800 w-full mt-2">Login</button>
                    <button onClick={ () => registerWithGoogle() } className="px-5 text-white py-1 outline-none border-2 border-white rounded-md w-full mt-3 bg-purple-600 hover:bg-purple-700 flex items-center space-x-2 text-center justify-center">
                        <img src="https://www.freepnglogos.com/uploads/google-logo-png/google-logo-png-webinar-optimizing-for-success-google-business-webinar-13.png" className="w-8 h-8" alt="" /> <span>Sign In With Google</span> </button>
                </div>
                <div className="mt-2">
                    <span>Don't Have an Account? <Link to="/auth/register" > Register</Link></span>
                </div>
            </div>
        </div>
    )
}

export default Login