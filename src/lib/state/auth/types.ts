import { User } from "@/lib/schemas/user/user.schema";

export const Auth = 'auth';

export interface AuthState {
    user?: User;
    token?: string;
}

export interface Session {
    user: User;
}
