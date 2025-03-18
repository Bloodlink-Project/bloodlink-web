export interface User {
    id: number;
    email: string;
    name: string;
    role: string;
}

export const Auth = 'auth';

export interface AuthState {
    user?: User;
    token?: string;
}

export interface Session {
    user: User;
}
