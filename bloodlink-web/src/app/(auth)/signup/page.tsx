'use client';

import React, { useState } from 'react';
import GradientButton from '../../../../components/Button/GradientButton';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { SignupDto, signupSchema } from '@/lib/schemas/auth';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { signup } from '@/actions/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { toast } = useToast();

  const form = useForm<SignupDto>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      confirm_password: '',
    },
  });
  const router = useRouter();

  const handleVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleReVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const onSubmit = async (data: SignupDto) => {
    try {
      const response = await signup(data);
      if (response.status === 200) {
        router.push('/login');
        toast({
          title: 'Account created successfully!',
          description: 'You can now login to your account.',
        });
      } else {
        toast({
          title: response.message ? 'Error' : 'Unable to create account.',
          variant: 'destructive',
          description: response.message,
        });
      }
    } catch {
      toast({ title: 'Unable to create account.', variant: 'destructive' });
    }
  };

  return (
    <div className="flex justify-between bg-gradient-to-br from-[#FFCBD7] to-[#BFC2FF] w-screen h-full">
      <div className="font-semibold text-3xl mt-14 ml-10 ">
        <h1>Join Bloodlink,</h1>
        <h1 className="mt-5">save lives!</h1>
      </div>
      <div className="relative w-2/3 flex flex-col items-center h-screen bg-white bg-opacity-50 pt-20">
        <Image
          src="/robot.png"
          alt="This is a blood robot"
          width={330}
          height={300}
          className="absolute -left-40 bottom-0"
        />
        <Image
          src="/Ellipse.png"
          alt="This is a blood robot"
          width={200}
          height={300}
          className="absolute right-0 top-0"
        />

        <h1 className="font-semibold text-3xl mb-8">Create your account</h1>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-3"
          >
            <div className="flex items-start justify-between w-full gap-10">
              <div className="flex flex-col gap-1">
                <Label>First name</Label>
                <FormField
                  control={form.control}
                  name="first_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          autoComplete="name"
                          className="text-sm placeholder:text-md"
                          placeholder="First Name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="" />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <Label>Last name</Label>
                <FormField
                  control={form.control}
                  name="last_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          autoComplete="name"
                          className="text-sm placeholder:text-md"
                          placeholder="Last Name"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <Label>Email</Label>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        autoComplete="email"
                        className="text-sm placeholder:text-md"
                        placeholder="Email"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="" />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-1">
              <Label>Password</Label>
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="name"
                          className="text-sm placeholder:text-md"
                          placeholder="Password"
                          {...field}
                        />
                        <FontAwesomeIcon
                          icon={showPassword ? faEyeSlash : faEye}
                          onClick={handleVisibility}
                          className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-400 cursor-pointer"
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="" />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-1">
              <Label>Confirm Password</Label>
              <FormField
                control={form.control}
                name="confirm_password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showConfirmPassword ? 'text' : 'password'}
                          autoComplete="name"
                          className="text-sm placeholder:text-md"
                          placeholder="Re-enter password"
                          {...field}
                        />
                        <FontAwesomeIcon
                          icon={showPassword ? faEyeSlash : faEye}
                          onClick={handleReVisibility}
                          className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-400 cursor-pointer"
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="" />
                  </FormItem>
                )}
              />
            </div>

            <GradientButton text="Create account" type="submit" />

            <div>
              <p className="text-center">
                Already have an account?{' '}
                <span className="text-[#DD2804]">
                  <Link href="/login">Login</Link>
                </span>
              </p>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Signup;
