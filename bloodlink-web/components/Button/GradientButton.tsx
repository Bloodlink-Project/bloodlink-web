import Link from 'next/link';
import React from 'react'

interface GradientButtonProps { 
    text: string;
    href?: string;
    type: "button" | "submit" | "reset" | undefined;
}
const GradientButton = (props: GradientButtonProps) => {
  return (
        <button type={props.type} className='mt-3 bg-gradient-to-br from-[#791818] to-[#0955B5] text-white py-2 px-4 rounded-md w-full'>
            {props.text}
        </button>
  )
}

export default GradientButton
