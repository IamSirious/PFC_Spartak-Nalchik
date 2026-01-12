import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Hero = () => {
	return (
		<div className="bg-dark-subtle text-secondary px-4 py-5 text-center">
			<div className="py-5">
				<h1 className="display-5 fw-bold text-white">ЛУЧШИЙ РЕЗУЛЬТАТ В ИСТОРИИ КЛУБА</h1>
				<Container>
					<Row>
						<Col lg={6} className="mx-auto">
							<p className="fs-5 mb-4">
								Подводим итоги 5 сезона выступления команды <br/>в Премьер-Лиге в 2010 году.
							</p>
							<div className="d-grid gap-2 d-sm-flex justify-content-sm-center">

							{/* <Button type="button" className="btn-outline-info btn-lg px-4 me-sm-3"> 1 </Button> */}
							{/* <Button type="button" className="btn-outline-light btn-lg px-4"> 2 </Button> */}

							</div>
						</Col>
					</Row>
				</Container>
			</div>
		</div>
	);
};

export default Hero;