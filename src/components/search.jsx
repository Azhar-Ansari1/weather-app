import { useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
function Search({city, setCity }) {
  return (
    <div >
        <div className="relative pt-10 pl-5  ">
            
        <FaLocationDot className="absolute top-13 left-9" />
      <input
      value={city}
        onChange={(event)=>setCity(event.target.value)}
       type="text" 
       placeholder='Search for a city...' 
       className='p-2 w-full pl-10 rounded-full shadow-md bg-gray-800 text-white placeholder:text-gray-500 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400' />
        
        </div>
    </div>
  )
}   
export default Search