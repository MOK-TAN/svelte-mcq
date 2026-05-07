import { redirect } from '@sveltejs/kit';

export const load = async ({ url, cookies }) => {
    if (url.pathname === '/admin/login') {
        return {};
    }

    if (cookies.get('admin_auth') !== 'true') {
        throw redirect(303, '/admin/login');
    }

    return {};
};

// import { redirect } from '@sveltejs/kit';
// import { isAdmin } from '$lib/utils/isAdmin.js';

// export const load = async ({ url, locals: { safeGetSession } }) => {
// 	const { user } = await safeGetSession();

// 	// Login page is publicly accessible
// 	if (url.pathname === '/admin/login') {
// 		return { user };
// 	}

// 	if (!user || !isAdmin(user)) {
// 		throw redirect(303, '/admin/login');
// 	}

// 	return { user };
// };