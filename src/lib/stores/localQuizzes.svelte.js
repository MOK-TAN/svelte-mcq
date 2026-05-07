import { browser } from '$app/environment';

const KEY = 'localQuizzes';

function load() {
	if (!browser) return [];
	try {
		return JSON.parse(localStorage.getItem(KEY) || '[]');
	} catch {
		return [];
	}
}

function persist(list) {
	if (!browser) return;
	try {
		localStorage.setItem(KEY, JSON.stringify(list));
	} catch (_) {}
}

function createLocalQuizzes() {
	let items = $state(load());

	return {
		get items() {
			return items;
		},
		save(title, questions) {
			const entry = {
				id: crypto.randomUUID(),
				title: title.trim() || 'UNTITLED',
				questions,
				savedAt: new Date().toISOString()
			};
			items = [entry, ...items];
			persist(items);
			return entry;
		},
		remove(id) {
			items = items.filter((q) => q.id !== id);
			persist(items);
		},
		get(id) {
			return items.find((q) => q.id === id);
		},
		clear() {
			items = [];
			persist(items);
		}
	};
}

export const localQuizzes = createLocalQuizzes();