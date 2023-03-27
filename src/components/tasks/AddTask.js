import React, { useEffect, useState } from 'react'
import { Checkbox, FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { collection, deleteDoc, doc, getDocs, orderBy, query, setDoc, where } from 'firebase/firestore';
import { db } from '../../config/firebase';
import DisplayTasks from './DisplayTasks';


export default function AddTask()
{
    const [tag, setTag] = useState("Other")
    const [deadline, setDeadline] = useState()
    const [taskName, setTaskName] = useState("")
    const [tasks, setTasks] = useState([])
    const [imp, setImp] = useState(false)
    const user = JSON.parse(localStorage.getItem("user"))

    useEffect(() =>
    {
        getTasks()
    }, [])

    const getTasks = async () =>
    {
        const q = query(collection(db, "tasks"), orderBy("deadline", "asc"), where("owner", "==", user.id));
        getDocs(q).then((snap) =>
        {
            setTasks(snap.docs.map(d => ({ id: d.id, ...d.data() })))
        })
    }
    const addTask = async () =>
    {
        const id = Math.floor(Math.random() * 1000000000).toString()
        try
        {
            await setDoc(doc(db, "tasks", id), {
                title: taskName,
                owner: user?.id,
                deadline: deadline.$d,
                important: imp,
                id

            });
            alert("Added new Task")
            getTasks()
        } catch (error)
        {
            alert(error.message)
        }
    }
    const deleteTask = async (id) =>
    {
        try
        {

            await deleteDoc(doc(db, "tasks", id));
        } catch (error)
        {
            alert(error.message)
        }

        getTasks()

    }
    return (
        <div>

            <div className='border-2 border-gray-300 border-solid py-2 px-3'>

                <h1 className="text-2xl text-center font-bold">New Task</h1>
                <div className='flex flex-col lg:flex-row items-center  px-3 md:px-5 py-3 rounded-md'>

                    <div className='flex flex-col md:flex-row items-end space-y-3 md:space-x-2 md:w-6/7 w-full'>
                        <input value={ taskName } onChange={ e => setTaskName(e.target.value) } type="text" className="input w-full md:w-3/4 mb-2 outline-none" placeholder='Enter Task' />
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
                                <MenuItem value={ "Programming" }>Programming</MenuItem>
                                <MenuItem value={ "Computer Science" }>Computer Science</MenuItem>
                                <MenuItem value={ "Other" }>Other</MenuItem>
                            </Select>
                        </FormControl>
                    </div>
                </div>
                <div className='flex items-end flex-col md:flex-row spaace-y-3 md:space-x-2 md:ml-5'>
                    <div className='w-full md:w-3/4'>

                        <LocalizationProvider dateAdapter={ AdapterDayjs }>
                            <DemoContainer components={ ['DateTimePicker'] }>
                                <DateTimePicker value={ deadline } onChange={ (newValue) => setDeadline(newValue) } label="Select Your Task Deadline" />
                            </DemoContainer>
                        </LocalizationProvider>
                    </div>
                    <h1 className='text-lg w-full md:mt-0 mt-2 flex justify-between md:w-1/4 py-1.5 items-center px-2 rounded-md font-semibold border-2 border-solid border-gray-300'>
                        Important
                        <Checkbox checked={ imp } onChange={ () => setImp(!imp) } sx={ { fontSize: { xs: 16, xl: 24 } } } color='warning' size='medium' defaultChecked />
                    </h1>
                </div>
                <button onClick={ addTask } className="button w-full mt-3 bg-pink-600 hover:bg-pink-800">Add New Task</button>
            </div>
            <DisplayTasks tasks={ tasks } deleteTask={ deleteTask } />
        </div>
    )
}
