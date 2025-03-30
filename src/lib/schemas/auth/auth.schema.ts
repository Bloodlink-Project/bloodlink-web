import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().email({
        message: 'Please enter a valid email address',
    }),
    password: z.string().min(6, {
        message: 'Please enter your password',
    }),
});
export type LoginSchema = z.infer<typeof loginSchema>;

export const signupSchema = z
    .object({
        first_name: z.string().min(1, {
            message: 'Please enter your first name',
        }),
        last_name: z.string().min(1, {
            message: 'Please enter your last name',
        }),
        email: z.string().email({
            message: 'Please enter a valid email address',
        }),
        hospital_name: z.string().min(1, {
            message: 'Please enter your hospital name',
        }),
        location: z.string().min(1, {
            message: 'Please enter your hospital location',
        }),
        license_document: z.string().min(1, {
            message: 'Please upload your license document or attach link'
        }),
        password: z.string().min(6, {
            message: 'Please enter a password with at least 6 characters',
        }),
        confirm_password: z.string(),
    })
    .superRefine(({ confirm_password, password }, ctx) => {
        if (confirm_password !== password) {
            ctx.addIssue({
                code: 'custom',
                message: 'The passwords did not match',
                path: ['confirm_password'],
            });
        }
    });
export type SignupSchema = z.infer<typeof signupSchema>;

export const resetPasswordSchema = z
    .object({
        email: z.string().email({
            message: 'Please enter a valid email address',
        }),
        password: z.string().min(6, {
            message: 'Please enter a password with at least 6 characters',
        }),
        confirm_password: z.string(),
    })
    .superRefine(({ confirm_password, password }, ctx) => {
        if (confirm_password !== password) {
            ctx.addIssue({
                code: 'custom',
                message: 'The passwords did not match',
                path: ['confirm_password'],
            });
        }
    });
export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;


export const forgetPasswordSchema = z
    .object({
        email: z.string().email({
            message: 'Please enter a valid email address',
        }),
        accountType: z.string().min(1, {
            message: 'Please select your account type',
        })

    })

export type ForgetPasswordSchema = z.infer<typeof forgetPasswordSchema>;
