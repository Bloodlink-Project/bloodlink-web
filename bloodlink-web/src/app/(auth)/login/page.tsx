'use client';

import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import GradientButton from '../../../../components/Button/GradientButton';
import Link from 'next/link';
import Image from 'next/image';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { LoginDto, loginSchema } from '@/lib/schemas/auth';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { login } from '@/actions/auth';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm<LoginDto>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleVisibility = () => {
    setShowPassword(!showPassword);
  };

  const router = useRouter();

  const onSubmit = async (data: LoginDto) => {
    try {
      const response = await login(data);
      if (response.status === 200) {
        router.push('/dashboard');
        toast({
          title: 'Welcome back!',
        });
      } else {
        toast({
          title: response.message ? 'Error' : 'Unable to create account.',
          variant: 'destructive',
          description: response.message,
        });
      }
    } catch {
      toast({
        title: 'Unable to login. Please try again later.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#FFCBD7] to-[#BFC2FF] flex items-center justify-center h-screen relative">
      <Image
        src="/Leftellipse.svg"
        alt="This is a decoration"
        width={480}
        height={450}
        className="absolute top-0 right-0 z-0"
      />
      <div className="flex flex-col items-center justify-center h-fit gap-10 bg-white backdrop-blur-sm py-10 px-28 rounded-3xl bg-opacity-50">
        <h1 className="font-semibold text-3xl">Welcome back!</h1>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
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
                    <FormMessage />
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

            <GradientButton text="Login" type="submit" />
            <div>
              <p className="text-center mt-2">
                Don&apos;t have an account?{' '}
                <span className="text-[#DD2804]">
                  <Link href="/signup">Sign up</Link>
                </span>
              </p>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Login;
