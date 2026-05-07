import { redirect } from '@sveltejs/kit';

export const actions = {
    default: async ({ cookies }) => {
        cookies.delete('admin_auth', { path: '/' });
        throw redirect(303, '/admin/login');
    }
};