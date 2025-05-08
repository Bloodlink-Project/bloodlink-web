import { User } from "@/lib/schemas/user/user.schema";
import { AccountType } from '@/lib/schemas/common/types';

export const Auth = 'auth';

export interface AuthState {
    user?: User;
    accountType?: AccountType;
    token?: string;
}

export interface Session {
    user: User;
}
