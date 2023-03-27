import { Chip } from '@mui/material';
import { Link } from 'react-router-dom';

export default function ListFiles({ docs, deleteFile })
{
    return (
        <div className='mt-3 flex flex-col space-y-3'>
            <h1 className="text-center text-2xl">YOUR FILES</h1>
            { docs?.map((doc, index) =>
            (
                <div key={ index } className='flex flex-col space-y-3 md:flex-row px-4 py-2 bg-gray-100 justify-between text-black rounded-md hover:bg-gray-200 duration-150 cursor-pointer'>
                    <div className='flex items-center space-x-2 text-lg'>

                        <span>{ index + 1 }.</span>
                        <h1>{ doc.name }</h1>
                    </div>
                    <div>

                        <div className='flex items-center space-x-2 justify-between'>
                            <div>

                                <Chip label={ doc.tag } color="primary" variant='outlined' />
                            </div>
                            <div className='space-x-2'>

                                <button className="md:px-5 px-3 duration-150 hover:bg-blue-800 py-1 text-sm md:text-lg font-semibold bg-blue-600 outline-none text-white rounded-md shadow-md"><Link to={ doc.url }>  Open File</Link></button>
                                <button onClick={ () => deleteFile(doc.name) } className="md:px-5 text-sm md:text-lg duration-150 hover:bg-pink-800 py-1 px-3 font-semibold bg-pink-600 outline-none text-white rounded-md shadow-md">Delete File</button>
                            </div>

                        </div>
                    </div>

                </div>
            )) }
        </div>
    )
}
