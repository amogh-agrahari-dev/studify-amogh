import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from 'react'
import { auth, db } from "../../config/firebase";
import { doc, setDoc } from "firebase/firestore";
import { toast } from 'react-toastify';
import { Link, useNavigate } from "react-router-dom";

function Register()
{
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [name, setname] = useState("")
    const [phone, setphone] = useState("0000000000")
    const router = useNavigate()
    const register = async () =>
    {
        try
        {
            const res = await createUserWithEmailAndPassword(auth, email, password)
            console.log(res);
            await setDoc(doc(db, "users", res.user.uid), {
                name: name,
                email: res.user.email,
                photo: res.user.photoURL,
                id: res.user.uid,
                phone: phone,
                provider: res?.user?.providerId,
            });
            router("/auth/login")
        } catch (error)
        {
            toast.error(error.message)

        }

    }
    return (
        <div className="p-5">


            <div className="mx-auto max-w-2xl p-5 rounded-lg my-10 border-2 border-gray-400">
                <div className="flex flex-col items-center mb-2">

                    <img src="https://thumbs.dreamstime.com/b/protection-shield-security-lock-safety-vector-icon-symbol-147431951.jpg" className="h-20 rounded-lg justify-self-center" alt="" />
                </div>
                <h1 className="text-3xl font-bold text-center mb-2">Register</h1>
                <div>
                    <span className="font-semibold  w-full">Enter Name:-</span>
                    <input value={ name } onChange={ e => setname(e.target.value) } type="text" className="input w-full outline-none my-2 text-black" placeholder="Enter Name" />
                </div>
                <div>
                    <span className="font-semibold  w-full">Enter Email:-</span>
                    <input value={ email } onChange={ e => setemail(e.target.value) } type="text" className="input w-full outline-none my-2 text-black" placeholder="Enter Email" />
                </div>
                <div>
                    <span className="font-semibold  w-full">Enter Password:-</span>
                    <input value={ password } onChange={ e => setpassword(e.target.value) } type="password" className="input w-full outline-none my-2 text-black" placeholder="Enter Password" />
                </div>
                <div>
                    <span className="font-semibold  w-full">Enter Phone Number:-</span>
                    <input value={ phone } onChange={ e => setphone(e.target.value) } type="number" className="input w-full outline-none my-2 text-black" placeholder="Enter Password" />
                </div>
                <div>
                    <button onClick={ () => register() } className="button bg-pink-600 hover:bg-pink-800 w-full mt-2">Register</button>

                </div>
                <div className="mt-2">
                    <span>Have an Account? <Link to="/auth/login" > SignIn</Link></span>
                </div>
            </div>
        </div>
    )
}

export default Register