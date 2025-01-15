import React from 'react'
import Image from 'next/image'

interface CircleCardProps { 
    icon: string,
    title: string,
    description: string
}
const CircleCard = (props: CircleCardProps) => {
    return (
        <div className='flex flex-col items-center justify-center'>
                <div className='w-32 h-32 md:w-40 md:h-40 flex items-center justify-center p-10 rounded-full shadow-md'>

                    <Image src={props.icon} alt="this is an icon" width={100} height={100} />
                </div>
                <div>
                    <h1 className='text-2xl font-semibold text-center pt-5'>{props.title}</h1>
                </div>
                <div>
                    <p className='text-lg text-center w-44 md:w-72'>{props.description}</p>
                </div>
        </div>
  )
}

export default CircleCard
