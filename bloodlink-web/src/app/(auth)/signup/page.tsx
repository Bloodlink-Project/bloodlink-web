'use client'
import React, { ChangeEvent, useState } from 'react'
import GradientButton from '../../../../components/Button/GradientButton';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';

const Signup = () => {
  const [formValues, setFormValues] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    confirmPassword: ''
  })
  
  const [formErrors, setFormErrors] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    confirmPassword: ''
  })

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  const validatePassword = (password: string) => {
    return password.length > 6;
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormValues({
      ...formValues,
      [name]: value
    })

    let error = ''
    if (name === 'email') {
      error = validateEmail(value) ? '' : 'Email is invalid';
    }
    if (name === 'password') {
      error = validatePassword(value) ? '' : 'Password is too short';
    }
    if (name === 'confirmPassword' && formValues.password) {
      error = value === formValues.password ? '' : 'Passwords do not match';
    }
    if (name === 'firstName' || name === 'lastName') {
      error = value ? '' : 'Field is required';
    }

    setFormErrors({
      ...formErrors,
      [name]: error
    })

  }

  const handleVisibility = () => {
    setShowPassword(!showPassword);
  }

  const handleReVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  }

 
  const handleSubmit = (e: React.FormEvent) => {
    
    e.preventDefault();

    const errors = {...formErrors};

    if (!formValues.firstName.trim()) {
      errors.firstName = 'First name is required';
    }
    if (!formValues.lastName.trim()) {
      errors.lastName = 'Last name is required';
    }
    if (!formValues.email || !validateEmail(formValues.email)) {
      errors.email = 'Please enter a valid email';
    }
    if (!formValues.password) {
      errors.password = 'Password is required';
    }
    if (formValues.password !== formValues.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    if (!validatePassword(formValues.password)) {
      errors.password = 'Password is too short';
    }
    if (!formValues.confirmPassword) { 
      errors.confirmPassword = 'Please confirm your password';
    }
    setFormErrors({...errors});

    if (Object.values(errors).every((error) => error === '')) {
      setFormValues({
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        confirmPassword: ''
      });
      console.log('Form submitted');
      setFormSubmitted(true);
    }
  };

    return (
      <div className='flex justify-between bg-gradient-to-br from-[#FFCBD7] to-[#BFC2FF] w-screen h-full'>
        <div className='font-semibold text-3xl mt-14 ml-10 '>
          <h1>Join Bloodlink,</h1>
          <h1 className='mt-5'>save lives!</h1>
        </div>
        <div className='relative w-2/3 flex flex-col items-center h-screen bg-white bg-opacity-50 pt-20'>
          <Image src="/robot.png" alt='This is a blood robot' width={330} height={300} className='absolute -left-40 bottom-0' />
          <Image src="/Ellipse.png" alt='This is a blood robot' width={200} height={300} className='absolute right-0 top-0' />
        
          <h1 className='font-semibold text-3xl mb-8'>Create your account</h1>
          <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
                  
            <div className='flex items-center justify-between w-full gap-10'>
              <div className='flex flex-col gap-1'>
                <label>First name</label>
                <input
                  type='text'
                  name='firstName'
                  placeholder='First name'
                  value={formValues.firstName}
                  onChange={handleChange}
                  className='border border-gray-300 w-56 rounded-md pl-3 placeholder:text-black placeholder:text-opacity-30 py-1  focus:outline-none' />
                {formErrors.firstName && <p className='text-red-500 text-sm'>{formErrors.firstName}</p>}
              </div>

              <div className='flex flex-col gap-1'>
                <label>Last name</label>
                <input
                  type='text'
                  placeholder='Last name'
                  name='lastName'
                  id='lastName'
                  value={formValues.lastName}
                  onChange={handleChange}
                  className='border border-gray-300 w-56 rounded-md pl-3 placeholder:text-black placeholder:text-opacity-30 py-1  focus:outline-none' />
                {formErrors.lastName && <p className='text-red-500 text-sm'>{formErrors.lastName}</p>}
              </div>
            </div>
          
            <div className='flex flex-col gap-1'>

              <label>Email</label>
              <input
                type='email'
                id='email'
                placeholder='Email'
                onChange={handleChange}
                name='email'
                value={formValues.email}
                className='border border-gray-300 w-full rounded-md pl-3 placeholder:text-black placeholder:text-opacity-30 py-1  focus:outline-none' />
              {formErrors.email && <p className='text-red-500 text-sm'>{formErrors.email}</p>}
            </div>
          
            <div className='flex flex-col gap-1'>
              
              <label>Password</label>
              <div className='relative'>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Password'
                  name='password'
                  value={formValues.password}
                  onChange={handleChange}
                  className='border border-gray-300 w-full rounded-md pl-3 placeholder:text-black placeholder:text-opacity-30 py-1  focus:outline-none' />
            
                {formErrors.password && <p className='text-red-500 text-sm'>{formErrors.password}</p>}
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} onClick={handleVisibility} className='absolute right-3 top-2 text-gray-400 cursor-pointer' />
              </div>
              
            </div>
          
            <div className='flex flex-col gap-1'>

              <label>Re-enter password</label>
              <div className='relative'>
                <input type={showConfirmPassword ? 'text' : 'password'}
                  placeholder='Re-enter password'
                  name='confirmPassword'
                  value={formValues.confirmPassword}
                  onChange={handleChange}
                  className='border border-gray-300 w-full rounded-md pl-3 placeholder:text-black placeholder:text-opacity-30 py-1  focus:outline-none' />
                {formErrors.confirmPassword && <p className='text-red-500 text-sm'>{formErrors.confirmPassword}</p>}
                <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} onClick={handleReVisibility} className='absolute right-3 top-2 text-gray-400 cursor-pointer' />
              </div>
          
            </div>
            {/* <button type='submit'>defrg</button> */}
            <GradientButton text='Create account' type='submit'/>
            {/* <p className='text-center'>Or</p>
            <div className='flex items-center justify-center gap-3'>

              <div className='flex items-center justify-center gap-3 bg-white border border-gray-300 py-1 px-5 rounded-md'>
                <Image src="/google.png" alt='This is a Google icon' width={20} height={20} />
                <p>Continue with Google</p>
              </div>
              <div className='flex items-center justify-center gap-3 bg-white border border-gray-300 py-1 px-5 rounded-md'>
                <Image src="/facebook.png" alt='This is a Google icon' width={20} height={20} />
                <p>Sign up with facebook</p>
              </div>
            </div> */}
            <div>
              <p className='text-center'>Already have an account? <span className='text-[#DD2804]'>
                <Link href="/login">Login</Link>
              </span></p>
            </div>
          </form>
        </div>

      </div>
    )
}


export default Signup
