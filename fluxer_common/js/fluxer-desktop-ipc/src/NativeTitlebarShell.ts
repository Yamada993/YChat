// SPDX-License-Identifier: AGPL-3.0-or-later

export const NATIVE_TITLEBAR_CONTROL_ATTR = 'data-window-control';

export type NativeTitlebarControlName = 'minimize' | 'maximize' | 'close';
export type NativeTitlebarLayout = 'macos' | 'controls';

export const NATIVE_TITLEBAR_CLASS = {
	root: 'fluxer-native-titlebar',
	left: 'fluxer-native-titlebar__left',
	wordmark: 'fluxer-native-titlebar__wordmark',
	spacer: 'fluxer-native-titlebar__spacer',
	action: 'fluxer-native-titlebar__action',
	controls: 'fluxer-native-titlebar__controls',
	control: 'fluxer-native-titlebar__control',
	controlClose: 'fluxer-native-titlebar__control--close',
} as const;

const NATIVE_TITLEBAR_DEFAULT_PRODUCT_NAME = 'Fluxer';

const NATIVE_TITLEBAR_WORDMARK_VIEWBOX = '0 0 1374 366';

const NATIVE_TITLEBAR_WORDMARK_PATHS: ReadonlyArray<string> = [
	'M697.89,280.99v-.22c-4.47,12.12-9.6,52.01-15.36,119.67-1.01,15.01-2.63,23.73-4.87,26.18-2.24,2.45-6.42,4.79-12.55,7.03-6.13,2.24-10.79,3.36-13.96,3.36-16.01,0-24.02-10.82-24.02-32.46,0-9.66,2.16-27.92,6.49-54.75,4.33-26.69,6.49-45.37,6.49-56.05,0-6.2-.87-11.97-2.6-17.31-11.98-12.84-26.55-30.87-43.71-54.1-19.91-26.54-34.12-42.99-42.63-49.34-17.02-12.26-27.81-21.67-32.35-28.24-4.54-6.56-6.82-12.51-6.82-17.85,0-3.32,3.14-7.57,9.41-12.77,6.28-5.19,12.01-7.79,17.2-7.79,21.78,0,55.76,30.87,101.92,92.62,15.29,20.77,25.82,33.76,31.59,38.95,5.48-5.91,11.11-12.41,16.88-19.48,5.63-7.07,11.39-13.56,17.31-19.48,34.91-35.92,58.43-62.25,70.55-78.99,11.54-16.16,24.31-24.24,38.3-24.24,6.35,0,11.54,2.6,15.58,7.79,4.04,5.19,6.06,10.6,6.06,16.23,0,8.51-26.26,39.75-78.77,93.7-38.09,39.68-58.14,62.18-60.16,67.52Z',
	'M1043.04,349.59c10.96,0,16.45,5.34,16.45,16.01,0,13.27-15.91,29.61-47.72,49.01-31.81,19.4-62.58,29.11-92.29,29.11-26.26,0-50.42-8.58-72.49-25.75s-33.11-42.2-33.11-75.09,11.54-70.62,34.62-111.45c23.08-40.83,51.68-74.08,85.8-99.76,34.12-25.68,67.41-38.52,99.87-38.52,19.33,0,34.77,5.77,46.31,17.31,11.54,11.54,17.31,25.03,17.31,40.47,0,16.74-1.3,28.75-3.9,36.03-2.6,7.29-8.15,13.53-16.66,18.72-8.51,5.19-15.44,7.79-20.77,7.79s-10.25-1.95-14.28-5.84c-4.04-3.9-6.06-9.16-6.06-15.8,0-4.62,1.22-11.32,3.68-20.12,2.31-8.8,3.46-16.16,3.46-22.07,0-9.95-3.39-14.93-10.17-14.93-20.77,0-44.07,11.11-69.9,33.33-25.83,22.22-47.93,49.81-66.33,82.77-18.39,32.97-27.59,62.07-27.59,87.32,0,16.74,4.83,30.87,14.5,42.41,9.66,11.54,23.8,17.31,42.41,17.31,10.96,0,24.78-2.96,41.44-8.87,16.66-5.91,32.06-13.92,46.2-24.02,14.28-10.24,24.02-15.36,29.21-15.36Z',
	'M1174.83,324.92c23.95-44.87,44.61-75.42,62-91.65,17.38-16.23,34.95-24.34,52.69-24.34,12.26,0,22.47,4.22,30.62,12.66,8.15,8.44,14.1,30.4,17.85,65.89,1.58,16.88,3.6,30.51,6.06,40.9,2.45,10.39,5.19,19.58,8.22,27.59,3.03,8.01,7.36,15.55,12.98,22.61,4.33,5.63,6.49,11.04,6.49,16.23s-2.49,9.96-7.47,14.28c-4.98,4.33-10.71,6.49-17.2,6.49-12.84,0-24.24-7-34.19-20.99-9.95-13.99-15.87-33.33-17.75-58-2.31-30.15-4.8-49.41-7.47-57.78-2.67-8.37-7.11-12.55-13.31-12.55-8.37,0-24.64,16.7-48.8,50.1-24.17,33.4-41.59,60.12-52.26,80.18-6.64,15.15-11.76,24.96-15.36,29.43-3.61,4.47-8.08,6.71-13.42,6.71-8.8,0-15.94-2.16-21.42-6.49-5.48-4.33-8.22-10.46-8.22-18.39,0-3.89,1.95-16.08,5.84-36.57,14.72-77.47,26.76-159.92,36.14-247.34,2.31-21.06,6.74-35.6,13.31-43.6,6.56-8.01,12.58-12.01,18.07-12.01,7.65,0,14.28,2.96,19.91,8.87,5.63,5.92,8.44,14.14,8.44,24.67,0,16.16-1.95,34.77-5.84,55.83-3.9,21.06-11.18,54.68-21.86,100.84-6.49,27.84-11.18,49.99-14.07,66.43Z',
	'M1550.5,352.19c-37.94,50.06-74.59,75.09-109.93,75.09-12.98,0-24.17-5.12-33.54-15.37-9.38-10.24-14.07-23.3-14.07-39.17,0-38.23,17.02-78.95,51.07-122.16,34.05-43.21,68.38-64.81,103.01-64.81,17.6,0,29.14,8.87,34.62,26.62,16.59,0,24.89,6.35,24.89,19.04,0,6.06-1.59,17.02-4.76,32.89-5.77,29.72-8.66,53.45-8.66,71.2s1.26,31.45,3.79,38.95c2.52,7.5,4.36,12.41,5.52,14.72,1.15,2.31,4.62,4.76,10.39,7.36,5.77,2.74,8.66,6.57,8.66,11.47,0,7.36-3.72,13.49-11.14,18.39-7.43,4.9-15.19,7.36-23.26,7.36-27.12,0-39.31-27.19-36.57-81.58ZM1537.52,232.09c-14.57,0-33.51,16.12-56.81,48.37-23.3,32.24-34.95,59.62-34.95,82.12,0,11.83,2.45,17.74,7.36,17.74,17.02,0,37.98-15.11,62.86-45.34,24.89-30.22,37.33-56.66,37.33-79.31,0-7.21-1.62-12.95-4.87-17.2-3.25-4.25-6.89-6.38-10.93-6.38Z',
	'M1749.8,248.97c-1.3,0-5.38,16.09-12.23,48.26-6.85,32.17-10.28,51.65-10.28,58.43,0,11.83,1.26,20.09,3.79,24.78,2.52,4.69,6.67,7.03,12.44,7.03,8.08,0,15.83-1.41,23.26-4.22,7.43-2.81,17.2-9.12,29.32-18.94,7.5-6.2,13.85-9.3,19.04-9.3,4.18,0,7.54,1.19,10.06,3.57,2.52,2.38,3.79,5.16,3.79,8.33,0,12.7-10.25,27.09-30.73,43.17-20.49,16.08-42.13,24.13-64.92,24.13-19.04,0-33.58-5.63-43.6-16.88-10.03-11.25-15.04-27.41-15.04-48.47,0-19.48,7.28-58.35,21.86-116.64-9.23,1.01-15.66,1.51-19.26,1.51h-4.54c-6.64,0-13.38-2.16-20.23-6.49-6.85-4.33-10.28-11.25-10.28-20.77,0-12.12,6.85-18.18,20.56-18.18l46.31-1.73c6.06-17.45,12.48-40.32,19.26-68.6,4.04-17.6,13.2-26.4,27.48-26.4,7.93,0,14.14,2.42,18.61,7.25,4.47,4.83,6.71,10.21,6.71,16.12,0,2.31-6.13,24.6-18.39,66.87,45.88-4.04,71.05-6.06,75.52-6.06,7.65,0,12.69,1.12,15.15,3.35,2.45,2.24,3.68,6.53,3.68,12.88,0,12.84-10.89,20.99-32.68,24.45l-74.66,12.55Z',
];

export const NATIVE_TITLEBAR_CONTROL_WIDTH_PX = 48;
export const NATIVE_TITLEBAR_CONTROL_ICON_SIZE_PX = 17;
export const NATIVE_TITLEBAR_CLOSE_HOVER_BACKGROUND = '#e81123';

export const NATIVE_TITLEBAR_CONTROL_ICON_PATH = {
	minimize: 'M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z',
	maximize:
		'M208,28H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28Zm-4,176H52V52H204Z',
	restore:
		'M180,64H40A12,12,0,0,0,28,76V216a12,12,0,0,0,12,12H180a12,12,0,0,0,12-12V76A12,12,0,0,0,180,64ZM168,204H52V88H168ZM228,40V180a12,12,0,0,1-24,0V52H76a12,12,0,0,1,0-24H216A12,12,0,0,1,228,40Z',
	close:
		'M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z',
} as const;

export type NativeTitlebarControlIconName = keyof typeof NATIVE_TITLEBAR_CONTROL_ICON_PATH;

function nativeTitlebarControlIconSvg(icon: NativeTitlebarControlIconName): string {
	return (
		'<svg viewBox="0 0 256 256" fill="currentColor" xmlns="http://www.w3.org/2000/svg">' +
		`<path d="${NATIVE_TITLEBAR_CONTROL_ICON_PATH[icon]}"/></svg>`
	);
}

function nativeTitlebarWordmarkSvg(className: string = NATIVE_TITLEBAR_CLASS.wordmark): string {
	const paths = NATIVE_TITLEBAR_WORDMARK_PATHS.map((d) => `<path fill="currentColor" d="${d}"/>`).join('');
	return (
		`<svg class="${className}" role="img" aria-label="${NATIVE_TITLEBAR_DEFAULT_PRODUCT_NAME}" xmlns="http://www.w3.org/2000/svg" ` +
		`fill="none" viewBox="${NATIVE_TITLEBAR_WORDMARK_VIEWBOX}">${paths}</svg>`
	);
}

function escapeHtml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

function nativeTitlebarProductNameHtml(productName: string): string {
	const name = escapeHtml(productName);
	return (
		`<span class="${NATIVE_TITLEBAR_CLASS.wordmark}" role="img" dir="auto" aria-label="${name}" ` +
		`style="align-items:center;display:inline-flex;font-weight:800;line-height:1">${name}</span>`
	);
}

interface StartupControlLabels {
	readonly minimize: string;
	readonly maximize: string;
	readonly close: string;
}

const DEFAULT_STARTUP_CONTROL_LABELS: StartupControlLabels = {
	minimize: 'Minimize window',
	maximize: 'Maximize window',
	close: 'Close window',
};

function controlButtonHtml(
	name: NativeTitlebarControlName,
	icon: NativeTitlebarControlIconName,
	label: string,
	extraClass?: string,
): string {
	const className = extraClass ? `${NATIVE_TITLEBAR_CLASS.control} ${extraClass}` : NATIVE_TITLEBAR_CLASS.control;
	return (
		`<button type="button" tabindex="-1" class="${className}" ${NATIVE_TITLEBAR_CONTROL_ATTR}="${name}" ` +
		`aria-label="${label}">${nativeTitlebarControlIconSvg(icon)}</button>`
	);
}

function nativeTitlebarControlsHtml(labels: StartupControlLabels = DEFAULT_STARTUP_CONTROL_LABELS): string {
	return (
		`<div class="${NATIVE_TITLEBAR_CLASS.controls}">` +
		controlButtonHtml('minimize', 'minimize', labels.minimize) +
		controlButtonHtml('maximize', 'maximize', labels.maximize) +
		controlButtonHtml('close', 'close', labels.close, NATIVE_TITLEBAR_CLASS.controlClose) +
		'</div>'
	);
}

export function buildNativeTitlebarStartupHtml(
	layout: NativeTitlebarLayout,
	productName: string | null = null,
): string {
	const mark =
		productName === null || productName === NATIVE_TITLEBAR_DEFAULT_PRODUCT_NAME
			? nativeTitlebarWordmarkSvg()
			: nativeTitlebarProductNameHtml(productName);
	const brand = `<div class="${NATIVE_TITLEBAR_CLASS.left}">${mark}</div>`;
	const spacer = `<div class="${NATIVE_TITLEBAR_CLASS.spacer}"></div>`;
	if (layout === 'macos') {
		return `${spacer}${brand}`;
	}
	return `${brand}${spacer}${nativeTitlebarControlsHtml()}`;
}
