import { fail, redirect } from '@sveltejs/kit';

const ADMIN_EMAIL = 'admin1@test.com';   // change to yours
const ADMIN_PASSWORD = 'test123';     // change to yours

export const load = async ({ cookies }) => {
    if (cookies.get('admin_auth') === 'true') {
        throw redirect(303, '/admin');
    }
    return {};
};

export const actions = {
    default: async ({ request, cookies }) => {
        const formData = await request.formData();
        const email = formData.get('email')?.toString().trim();
        const password = formData.get('password')?.toString();

        if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
            return fail(400, { email, error: 'Invalid credentials.' });
        }

        cookies.set('admin_auth', 'true', {
            path: '/',
            httpOnly: true,
            maxAge: 60 * 60 * 24 * 7  // 1 week
        });

        throw redirect(303, '/admin');
    }
};


// import { fail, redirect } from '@sveltejs/kit';
// import { isAdmin } from '$lib/utils/isAdmin.js';

// export const load = async ({ locals: { safeGetSession } }) => {
// 	const { user } = await safeGetSession();
// 	if (user && isAdmin(user)) {
// 		throw redirect(303, '/admin');
// 	}
// 	return {};
// };

// export const actions = {
// 	default: async ({ request, locals: { supabase } }) => {
// 		const formData = await request.formData();
// 		const email = (formData.get('email') || '').toString().trim();
// 		const password = (formData.get('password') || '').toString();

// 		if (!email || !password) {
// 			return fail(400, { email, error: 'Email and password required.' });
// 		}

// 		const { error } = await supabase.auth.signInWithPassword({ email, password });

// 		if (error) {
// 			return fail(400, { email, error: error.message });
// 		}

// 		throw redirect(303, '/admin');
// 	}
// };