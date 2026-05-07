import { browser } from '$app/environment';

function createTheme() {
	let value = $state('light');

	if (browser) {
		value = localStorage.getItem('theme') || 'light';
	}

	return {
		get value() {
			return value;
		},
		toggle() {
			value = value === 'dark' ? 'light' : 'dark';
			if (browser) {
				localStorage.setItem('theme', value);
				document.documentElement.setAttribute('data-theme', value);
			}
		}
	};
}

export const theme = createTheme();