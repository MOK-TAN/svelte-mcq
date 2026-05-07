import { PUBLIC_ADMIN_EMAIL } from '$env/static/public';

export function isAdmin(user) {
	if (!user) return false;
	return user.email === PUBLIC_ADMIN_EMAIL;
}