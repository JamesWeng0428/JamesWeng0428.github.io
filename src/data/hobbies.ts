interface MediaVideo {
	type: 'video';
	src: string;
	poster: string;
}

interface MediaImage {
	type: 'image';
	src: string;
	alt: string;
}

export const boulderingMedia: MediaVideo[] = [
	{ type: 'video', src: '/bouldering-1.mp4', poster: '/bouldering-1-poster.jpg' },
	{ type: 'video', src: '/bouldering-2.mp4', poster: '/bouldering-2-poster.jpg' },
];

export const cyclingMedia: MediaImage[] = [
	{ type: 'image', src: '/ride-1.webp', alt: 'Cycling — ride 1' },
	{ type: 'image', src: '/ride-2.webp', alt: 'Cycling — ride 2' },
	{ type: 'image', src: '/ride-3.webp', alt: 'Cycling — ride 3' },
];
