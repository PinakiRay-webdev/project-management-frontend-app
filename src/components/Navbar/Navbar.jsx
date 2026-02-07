import React, { useEffect, useState } from 'react'
import { useLocation} from 'react-router-dom'

const Navbar = () => {

    const [pathName, setPathName] = useState("")
    const location = useLocation().pathname.split("/")[1]
        useEffect(() =>{
        setPathName(location)
    },[location])

  return (
    <div className='border-b border-zinc-300 py-3 px-2 flex-1' >
      <h4 className='text-2xl font-semibold' >{pathName === "" ? "Dashboard" : pathName}</h4>
    </div>
  )
}

export default Navbar
