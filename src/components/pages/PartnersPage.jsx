import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

function PartnersPage() {
	// Массив с уникальными источниками изображений
	const images = [
		'/assets/images/PartnerOne.png',
		'/assets/images/PartnerTwo.png',
		'/assets/images/PartnerThree.png',
		'/assets/images/PartnerFour.png',
		'/assets/images/PartnerFive.png',
	];

	return (
		<section id="seven">
			<Container fluid>

				<div className="section-title">
					<h1>ПАРТНЕРЫ КЛУБА</h1>
				</div>

				<Row xs={1} md={2} className="g-4">
					{images.map((imageSrc, idx) => (
						<Col key={idx}>
							<Card>
								<Card.Img
									variant="top"
									src={imageSrc}
									style={{
										objectFit: 'contain', // сохраняет пропорции, но вписывает целиком
										maxHeight: '200px',	 // максимальная высота изображения
										width: '100%',				// полная ширина карточки
									}}
								/>
								<Card.Body>
									<Card.Title>Card title {idx + 1}</Card.Title>
								</Card.Body>
							</Card>
						</Col>
					))}
				</Row>
			</Container>
		</section>
	);
};

export default PartnersPage;