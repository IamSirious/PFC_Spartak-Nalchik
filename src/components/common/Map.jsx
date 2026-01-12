import React from 'react';
import { Card } from 'react-bootstrap';

const Map = () => {
	return (

		<Card>
			<Card.Header><h4>КАРТА</h4></Card.Header>
			<div className="d-none d-sm-block">
				<div id="map" style={{ height: '500px' }}>
					<iframe
						width="100%"
						height="100%"
						frameBorder="0"
						marginHeight="0"
						marginWidth="0"
						title="map"
						scrolling="no"
						src="https://yandex.ru/map-widget/v1/?l=sat%2Cskl&ll=43.589939%2C43.469791&mode=poi&poi%5Bpoint%5D=43.590617%2C43.469594&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D1083412115&z=16"
					></iframe>
				</div>
			</div>
		</Card>

	);
};

export default Map;