import { Chip } from '@mui/material'
import React from 'react'

export default function DisplayTasks({ tasks, deleteTask })
{
    return (
        <div className='border-2 border-gray-300 mt-3 px-3 md:px-5 py-2 rounded-lg flex flex-col space-y-2 '>{ tasks.map((task, index) =>
        (
            <div className='bg-gray-200 rounded-md px-3 py-1.5 cursor-pointer hover:bg-gray-200 duration-200' key={ task.id }>
                <div className='flex items-center text-lg flex-wrap justify-between'>
                    <div className="flex items-center space-x-2">
                        <span>{ index + 1 }. </span>

                        <h1 className="text-xl">{ task.title }</h1>
                    </div>

                </div>
                <div className='flex flex-col md:flex-row items-center justify-between'>
                    To be Completed By { JSON.stringify(task.deadline.toDate().toDateString()).replace(/['"]+/g, '') }
                    <div className='flex md:space-x-3 md:flex-row space-x-10 mt-2 md:justify-start'>

                        <div className='md:mb-0 mb-2'>

                            { task.important && (

                                <Chip label="Important" variant="outlined" color="error" />
                            ) }
                        </div>
                        <button className="button bg-pink-600 hover:bg-pink-800 md:w-auto w-full text-sm md:text-lg h-8 md:h-auto" onClick={ () => deleteTask(task.id) }>Done</button>
                    </div>
                </div>
            </div>
        )) }</div>
    )
}
