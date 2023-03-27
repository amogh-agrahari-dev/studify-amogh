import React, { useRef, useState } from 'react'
import { getDownloadURL, ref, uploadString } from "firebase/storage";
import { db, storage } from "../config/firebase"
import { toast } from 'react-toastify';
import { doc, updateDoc } from 'firebase/firestore';
import BarLoader from "react-spinners/BarLoader";

function Profile()
{
    const [file, setFile] = useState()
    const [loading, setLoading] = useState(false)
    const fileRef = useRef(null)
    const user = JSON.parse(localStorage.getItem("user"))
    const [photo, setPhoto] = useState(user.photo)

    const changeHandler = (e) =>
    {
        const reader = new FileReader()
        if (e?.target?.files[0])
        {
            reader.readAsDataURL(e.target.files[0])
        }

        reader.onload = (readerEvent) =>
        {
            setFile(readerEvent.target.result)
        }

    }
    const upload = async () =>
    {

        const storageRef = ref(storage, `ProfileImages/${ user.email }`);
        if (file)
        {
            setLoading(true)
            await uploadString(storageRef, file, 'data_url');
            const url = await getDownloadURL(ref(storage, storageRef))
            setPhoto(url)
            try
            {
                const refer = doc(db, "users", user.id)
                await updateDoc(refer, {
                    photo: url
                })
            } catch (error)
            {
                toast.error(error.message)
            }
            setLoading(false)
            setFile(null)
            toast.success("File Uploaded!")

            setFile(null)
        } else
        {
            toast.error("File could not be uploaded")
        }

    }
    return (
        <div className='flex flex-col max-w-5xl mx-auto mt-10 bg-white border-2 border-solid border-gray-300 px-5 py-5 space-y-3 rounded-lg'>
            <h1 className="text-center font-bold text-2xl">YOUR PROFILE</h1>
            <div className="flex flex-col items-center">

                <img src={ photo } className="w-40 h-40 rounded-full justify-center align-middle" alt="" />
            </div>
            <div className="flex flex-col items-center" >

                <BarLoader color='blue' loading={ loading } />
            </div>
            <div className='flex flex-row space-x-2 items-center'>

                <span className="text-xl font-semibold border-l-2 border-solid space-x-2 my-2 px-2">Update</span>
                <input ref={ fileRef } onChange={ changeHandler } type="file" />


                <button className="px-3 py-1 bg-pink-600 hover:bg-pink-800 rounded-sm shadow-lg text-white max-w-full" onClick={ upload } >Upload</button>
            </div>
            { file && (
                <div className='flex flex-col items-center'>

                    <img className='h-20 w-20 justify-center rounded-full shadow-lg' src={ file } alt="" />
                </div>
            ) }
            <div className='flex flex-col  md:flex-row items-center space-y-2 md:space-x-2 justify-around border-b-2 py-2'>
                <h1 className="text-left font-bold text-xl">Your Email:</h1>
                <h1 className="text-lg md:text-xl font-bold flex-1">{ user.email }</h1>
            </div>
            <div className='flex flex-col  md:flex-row items-center space-y-2 md:space-x-2 justify-around border-b-2 py-2'>
                <h1 className="text-left font-bold text-xl">Your Name:</h1>
                <h1 className="text-xl text-center font-bold flex-1">{ user.name }</h1>
            </div>
            <div className='flex flex-col  md:flex-row items-center space-y-2 md:space-x-2 justify-around border-b-2 py-2'>
                <h1 className="text-left font-bold text-xl">Your UserID:</h1>
                <h1 className="md:text-xl text-md text-center font-bold flex-1 w-full">{ user.id }</h1>
            </div>
        </div>
    )
}

export default Profile