module.exports = {
	globDirectory: '_site/',
	globPatterns: [
		'**/*.{html,eot,svg,ttf,woff,woff2,ico,xml,png,webp,jpg,json,webmanifest,txt}'
	],
	globIgnores: [
		'admin/**/*',
		'sw.js',
		'sw.js.map'
	],
	ignoreURLParametersMatching: [
		/^utm_/,
		/^fbclid$/
	],
	swDest: '_site/sw.js'
};
