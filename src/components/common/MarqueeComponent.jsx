import React from 'react';

const MarqueeTags = [
	{ content: '\u265C' },
	{ content: 'СПАРТАК' },
	{ content: 'НАЛЬЧИК' }
];

const MarqueeTag = ({ content }) => (
	<div
		className="Marquee-tag"
		style={{
			fontWeight: 900,
			textShadow: '1px 1px 0 red, -1px -1px 0 white, -2px -2px green',
			letterSpacing: '0.5em'
		}}
	>
		{content}
	</div>
);

const MarqueeContent = () => {
	const tags = [];

	for (let i = 0; i < 4; i++) {
		MarqueeTags.forEach((tag) => tags.push(tag));
	}

	return (
		<div className="Marquee-content">{tags.map((tag, index) => <MarqueeTag key={index} content={tag.content} />)}</div>
	);
};

const MarqueeComponent = () => (
	<div className="Marquee">
		<MarqueeContent />
	</div>
);

export default MarqueeComponent;