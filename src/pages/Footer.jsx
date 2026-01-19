import React from 'react'
import { FaInstagramSquare } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
   <div className='bg-primary'>
    <div className='fs-5 text-center '>
<FaInstagramSquare />
<FaWhatsappSquare />
<FaTwitter />

    </div>

    <p className='text-center ' >@something on runing$</p>
   </div>
  )
}

export default Footer