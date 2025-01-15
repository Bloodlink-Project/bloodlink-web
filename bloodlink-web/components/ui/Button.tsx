import React from 'react'

interface ButtonProps { 
  color: string
  text: string
  link: string
  
}

const Button = (props: ButtonProps) => {
  return (
    <div className={`px-3  ${props.color} `}>
      
    </div>
  )
}

export default Button
