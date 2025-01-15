import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'

const Footer = () => {
    return (
      <div className='bg-gradient-to-br from-[#FFCBD7] to-[#d6d8ff]'>
            
    <div className='flex flex-col gap-10 md:flex-row items-start justify-between px-20 pt-10 pb-5'>
        <div>
            <h1 className='font-bold text-2xl '>BLOODLINK</h1>
            <p className='w-full md:w-96 pt-5 leading-10'>BloodLink is a transformative platform that bridges the gap between blood donors and hospitals, ensuring life-saving blood reaches those in need swiftly and efficiently. By connecting donors to nearby donation centers and hospitals to eligible donors, BloodLink streamlines the process of blood donation and distribution. </p>    
        
          </div>
          <div className='flex flex-col gap-9'>
              <h1 className='font-bold'>Pages</h1>
              <div>
                  
                    <p className='text-[#04254F] text-opacity-65'>Lorem ipsum</p>
              </div>
              <div>
                    <p className='text-[#04254F] text-opacity-65'>Lorem ipsum</p>
              </div>
              <div> 
                    <p className='text-[#04254F] text-opacity-65'>Lorem ipsum</p>
              </div>
          </div>
          <div className='flex flex-col gap-9'>
              <h1 className='font-bold'>Contact</h1>
              <div className='flex flex-items gap-3'>
                  <FontAwesomeIcon icon={faPhone}/>
                    <p className='text-[#04254F] text-opacity-65'>Lorem ipsum</p>
              </div>
              <div className='flex flex-items gap-3'>
                  <FontAwesomeIcon icon={faEnvelope}/>
                    <p className='text-[#04254F] text-opacity-65'>Lorem ipsum</p>
              </div><div className='flex flex-items gap-3'>
                  <FontAwesomeIcon icon={faLocationDot}/>

                    <p className='text-[#04254F] text-opacity-65'>Lorem ipsum</p>
              </div>
          </div>
      </div>
        <div className="mt-10 text-center text-sm text-[#04254F] text-opacity-65 pb-5">
        © 2025 BloodLink. All rights reserved.
      </div>
    </div>
  )
}

export default Footer
