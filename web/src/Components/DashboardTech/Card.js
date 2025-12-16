import React from 'react'
 
const Card = ({icon, title}) => {
    return (
        <div className='bg-white text-dark p-4 rounded-lg shadow-md flex items-center space-x-6 dark:bg-gray-900 dark:text-white'>
            <div className="text-4xl md:text-5xl text-gray-600 dark:text-white">{icon}</div>
            <div>
                <h2 className="text-lg font-semibold">{title}</h2>
            </div>
        </div>
    )
}
 
export default Card