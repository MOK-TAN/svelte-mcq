import { fail, redirect } from '@sveltejs/kit';
import { validateQuizJson } from '$lib/utils/validateQuiz.js';

export const actions = {
	default: async ({ request, locals: { supabase, safeGetSession } }) => {
		const { user } = await safeGetSession();

		const fd = await request.formData();
		const title = (fd.get('title') || '').toString().trim();
		const category = (fd.get('category') || 'general').toString().trim() || 'general';
		const uploader_name = (fd.get('uploader_name') || 'Admin').toString().trim() || 'Admin';
		const jsonRaw = (fd.get('questions') || '').toString();

		const fields = { title, category, uploader_name, jsonRaw };

		if (!title) return fail(400, { ...fields, error: 'Title required.' });
		if (!jsonRaw.trim()) return fail(400, { ...fields, error: 'JSON required.' });

		const result = validateQuizJson(jsonRaw);
		if (!result.valid) return fail(400, { ...fields, error: result.error });

		const { error } = await supabase.from('mcq_sets').insert({
			title,
			uploader_name,
			category,
			questions: result.data,
			status: 'approved',
			approved_at: new Date().toISOString(),
			created_by: user?.id || null
		});

		if (error) return fail(500, { ...fields, error: error.message });

		throw redirect(303, '/admin/sets');
	}
};