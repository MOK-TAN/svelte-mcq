import { fail } from '@sveltejs/kit';

export const load = async ({ locals: { supabase } }) => {
	const { data: pending, error } = await supabase
		.from('mcq_sets')
		.select('id, title, uploader_name, category, questions, created_at')
		.eq('status', 'pending')
		.order('created_at', { ascending: false });

	const uploaderNames = [...new Set((pending || []).map((p) => p.uploader_name))];
	let flaggedSet = new Set();
	if (uploaderNames.length > 0) {
		const { data: flagged } = await supabase
			.from('flagged_uploaders')
			.select('name')
			.in('name', uploaderNames);
		flaggedSet = new Set((flagged || []).map((f) => f.name));
	}

	return {
		pending: (pending || []).map((p) => ({
			...p,
			uploader_flagged: flaggedSet.has(p.uploader_name)
		})),
		error: error?.message || null
	};
};

export const actions = {
	approve: async ({ request, locals: { supabase } }) => {
		const fd = await request.formData();
		const id = fd.get('id')?.toString();
		if (!id) return fail(400, { error: 'Missing id.' });

		const { error } = await supabase
			.from('mcq_sets')
			.update({ status: 'approved', approved_at: new Date().toISOString() })
			.eq('id', id);

		if (error) return fail(500, { error: error.message });
		return { success: 'Approved.' };
	},
	reject: async ({ request, locals: { supabase } }) => {
		const fd = await request.formData();
		const id = fd.get('id')?.toString();
		const reason = fd.get('reason')?.toString().trim() || null;
		if (!id) return fail(400, { error: 'Missing id.' });

		const { error } = await supabase
			.from('mcq_sets')
			.update({ status: 'rejected', reject_reason: reason })
			.eq('id', id);

		if (error) return fail(500, { error: error.message });
		return { success: 'Rejected.' };
	}
};