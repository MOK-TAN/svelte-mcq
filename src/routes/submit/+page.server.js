import { fail } from '@sveltejs/kit';
import { validateQuizJson } from '$lib/utils/validateQuiz.js';

export const actions = {
	default: async ({ request, locals: { supabase } }) => {
		const formData = await request.formData();
		const title = (formData.get('title') || '').toString().trim();
		const uploader_name = (formData.get('uploader_name') || '').toString().trim();
		const category = (formData.get('category') || 'general').toString().trim() || 'general';
		const jsonRaw = (formData.get('questions') || '').toString();

		const fields = { title, uploader_name, category, jsonRaw };

		if (!title) return fail(400, { ...fields, error: 'Title is required.' });
		if (!uploader_name) return fail(400, { ...fields, error: 'Uploader name is required.' });
		if (!jsonRaw.trim()) return fail(400, { ...fields, error: 'JSON is required.' });

		const result = validateQuizJson(jsonRaw);
		if (!result.valid) {
			return fail(400, { ...fields, error: result.error });
		}

		const { data: banned } = await supabase
			.from('banned_uploaders')
			.select('name')
			.eq('name', uploader_name)
			.maybeSingle();

		if (banned) {
			return fail(403, { ...fields, error: 'This uploader name is banned from submitting.' });
		}

		const { error: insertError } = await supabase.from('mcq_sets').insert({
			title,
			uploader_name,
			category,
			questions: result.data,
			status: 'pending'
		});

		if (insertError) {
			return fail(500, { ...fields, error: insertError.message });
		}

		return { success: true };
	}
};