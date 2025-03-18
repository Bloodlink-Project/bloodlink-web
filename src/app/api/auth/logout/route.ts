'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET() {
    const userCookies = await cookies();
    const ccs = userCookies.getAll();

    for (const cc of ccs) {
        userCookies.delete(cc.name);
    }

    revalidatePath('/', 'layout');
    return redirect('/?loggedOut=true');
}
