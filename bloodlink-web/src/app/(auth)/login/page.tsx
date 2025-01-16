'use client'
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import GradientButton from '../../../../components/Button/GradientButton'
import Link from 'next/link'
import Image from 'next/image'

const Login = () => {
    const [formValues, setFormValues] = useState({
        email: '',
        password: ''
    })

    const [formErrors, setFormErrors] = useState({
        email: '',
        password: ''
    })

    const [formSubmitted, setFormSubmitted] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleVisibility = () => {
        setShowPassword(!showPassword);
    }

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { 
        const { name, value } = e.target;

        setFormValues({
            ...formValues,
            [name]: value
        })

        let error = ''
        if (name === 'email') {
            error = value ? '' : 'Email is required';
        }
        if (name === 'password') {
            error = value ? '' : 'Password is required';
        }
        if (name === 'email') {
            error = validateEmail(value) ? '' : 'Email is invalid';
        }
        setFormErrors({
            ...formErrors,
            [name]: error
        })
    }

    

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => { 
        e.preventDefault();

        const errors = {...formErrors}
        if (!formValues.email) {
            errors.email = 'Email is required';
        }
        if (!formValues.password) {
            errors.password = 'Password is required';
        }

        if (Object.values(errors).every((err) => err === '')) {

            setFormSubmitted(true);
        }
        
    }
    return (
        <div className='bg-gradient-to-br from-[#FFCBD7] to-[#BFC2FF] flex items-center justify-center h-screen relative'>
            <Image src='/Leftellipse.svg' alt='This is a decoration' width={480} height={450} className='absolute top-0 right-0 z-0' />
            <div className='flex flex-col items-center justify-center h-fit gap-10 bg-white backdrop-blur-sm py-10 px-28 rounded-3xl bg-opacity-50'>
            <h1 className='font-semibold text-3xl'>Welcome back!</h1>
            <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
                <div className='flex flex-col gap-1'>
                    <label>Email</label>
                    <input
                        type='email'
                        placeholder='Email'
                        value={formValues.email}
                        name='email'
                        onChange={handleChange}
                        className='border border-gray-300 w-64 rounded-md pl-3 placeholder:text-black placeholder:text-opacity-30 py-1  focus:outline-none' />
                                
                        
                    {formErrors.email && <p className='text-red-500 text-sm'>{formErrors.email}</p>}
                    
                </div>
                <div className='flex flex-col gap-1'>
                            <label>Password</label>
                            <div className='relative'>

                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder='Password'
                            value={formValues.password}
                            name='password'
                            onChange={handleChange}
                            className='border border-gray-300 w-64 rounded-md pl-3 placeholder:text-black placeholder:text-opacity-30 py-1  focus:outline-none' />
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} onClick={handleVisibility} className='absolute right-2 top-2 text-gray-400 cursor-pointer' />
                        </div>
                                
            
                    {formErrors.password && <p className='text-red-500 text-sm'>{formErrors.password}</p>}
                    
                </div>
                <GradientButton text='Login' type='submit' />
                <div>
                    <p className='text-center mt-2'>Don't have an account? <span className='text-[#DD2804]'>
                        <Link href="/signup">Sign up</Link>
                    </span></p>
                </div>
            </form>  
        </div>
    </div>
  )
}

export default Login
