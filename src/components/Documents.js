import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore'
import React, { useEffect, useRef, useState } from 'react'
import { db, storage } from '../config/firebase'
import BarLoader from "react-spinners/BarLoader";
import { deleteObject, getDownloadURL, ref, uploadString } from 'firebase/storage'
import ListFiles from './ListFiles'

export default function Documents()
{
    const [file, setFile] = useState()
    const [fileName, setFileName] = useState()
    const [loading, setLoading] = useState(false)
    const [tag, setTag] = useState("Other")
    const user = JSON.parse(localStorage.getItem("user"))
    const docRef = useRef(null)
    const [docs, setDocs] = useState([])
    useEffect(() =>
    {
        getFiles()
    }, [])

    const getFiles = async () =>
    {
        const q = query(collection(db, "files"), where("owner", "==", user.id));
        // const querySnapshot = await getDocs(q);
        getDocs(q).then((snap) =>
        {
            setDocs(snap.docs.map(d => ({ id: d.id, ...d.data() })))
        })
        // setDocs(querySnapshot.docs)
    }
    const upload = async () =>
    {
        const documentRef = ref(storage, `Documents/${ user.id }/${ fileName?.name }`);

        setLoading(true)
        try
        {
            await uploadString(documentRef, file, 'data_url')
            const url = await getDownloadURL(ref(storage, documentRef))
            await setDoc(doc(db, "files", fileName?.name), {
                owner: user.id,
                name: fileName?.name,
                url: url,
                tag: tag
            })
        } catch (error)
        {
            alert(error.message);
        }
        setLoading(false)
        getFiles()

    }

    const changeHandler = (e) =>
    {
        const reader = new FileReader()
        if (e?.target?.files[0])
        {
            reader.readAsDataURL(e.target.files[0])
            setFileName(e.target.files[0]);
        }
        reader.onload = (readerEvent) =>
        {
            setFile(readerEvent.target.result)
        }
    }
    const deleteFile = async (fileName) =>
    {
        const docRef = ref(storage, `Documents/${ user.id }/${ fileName }`);
        try
        {
            deleteObject(docRef)
            await deleteDoc(doc(db, "files", fileName));
        } catch (error)
        {

            alert("Uh-oh, an error occurred!", error.message)
        }
        getFiles()
    }
    return (
        <div className='flex flex-col max-w-6xl mx-auto w-full'>
            <div className='flex flex-col md:flex-row mb-4'>

                <BarLoader loading={ loading } color='blue' className="flex-1" />
            </div>
            <div className=' flex md:flex-row space-y-2 md:space-y-0 flex-col items-center md:space-x-3 w-'>


                <input type="file" hidden id='fileInput' onChange={ changeHandler } ref={ docRef } />
                <div className='flex flex-1 md:flex-row space-y-4 border-2 border-gray-400 p-3 rounded-lg md:space-y-0 flex-col items-center space-x-2 '>
                    <button className="button bg-blue-500 hover:bg-blue-700 w-full md:w-1/4" onClick={ () => docRef?.current?.click() }>New File</button>
                    <input value={ fileName?.name } type="text" className="px-5 w-full py-1.5 outline-none bg-gray-100 mb-2 md:mb-0 md:w-2/4 rounded-md shadow-md border-2 border-pink-600 focus-within:border-blue-600" placeholder='Enter File Name' />
                    <FormControl className='w-full md:w-1/4'>
                        <InputLabel id="demo-simple-select-label">Tag</InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={ tag }
                            label="Age"
                            size='small'
                            onChange={ e => setTag(e.target.value) }
                        >
                            <MenuItem value={ "Physics" }>Physics</MenuItem>
                            <MenuItem value={ "Chemistry" }>Chemistry</MenuItem>
                            <MenuItem value={ "Maths" }>Maths</MenuItem>
                            <MenuItem value={ "Other" }>Other</MenuItem>
                        </Select>
                    </FormControl>
                    <button onClick={ upload } className="button bg-pink-600 hover:bg-pink-800 w-full md:w-1/4">Upload New File</button>
                </div>
            </div>
            <ListFiles docs={ docs } deleteFile={ deleteFile } />
        </div >
    )
}
