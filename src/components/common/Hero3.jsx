import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Hero = () => {
	return (
		<div
			className="bg-dark text-secondary px-4 py-5 text-center"
			style={{
				backgroundImage: 'url(/assets/images/banner_03.png)',
				backgroundSize: 'cover', // Растягиваем изображение на всю область
				backgroundPosition: 'center', // Центрирование изображения
				backgroundRepeat: 'no-repeat', // Избавляемся от повтора изображения
				height: '85vh', // Высота блока равна высоте окна браузера
			}}
		>
			<div className="py-5">
				<h1 className="display-5 fw-bold text-white">Dark color hero</h1>
				<Container>
					<Row>
						<Col lg={6} className="mx-auto">
							<p className="fs-5 mb-4">
								Quickly design and customize responsive mobile-first sites with
								Bootstrap, the world's most popular front-end open-source toolkit,
								featuring Sass variables and mixins, responsive grid system,
								extensive prebuilt components, and powerful JavaScript plugins.
							</p>
							<div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
								<Button type="button" className="btn-outline-info btn-lg px-4 me-sm-3 fw-bold">
									Custom button
								</Button>
								<Button type="button" className="btn-outline-light btn-lg px-4">
									Secondary
								</Button>
							</div>
						</Col>
					</Row>
				</Container>
			</div>
		</div>
	);
};

export default Hero;