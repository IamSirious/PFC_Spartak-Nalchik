import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import { Row, Col, Card, ListGroup } from 'react-bootstrap';

const Contacts = () => {
	return (

		<Card>
			<Card.Header><h4>КОНТАКТЫ</h4></Card.Header>
			<ListGroup variant="flush">
				<ListGroup.Item>
					<Row>
						<Col sm={2} className="text-center">
							<Icon.GeoAlt width="1.75em" height="1.75em"/>
						</Col>
						<Col sm={10} className="text-start">
							<strong>Адрес:</strong><br/>
							<span>Кабардино-Балкарская республика, 360051, г. Нальчик,  пр. Шогенцукова, 13</span>
						</Col>
					</Row>
				</ListGroup.Item>
				<ListGroup.Item>
					<Row>
						<Col sm={2} className="text-center">
							<Icon.Telephone width="1.75em" height="1.75em"/>
						</Col>
						<Col sm={10} className="text-start">
							<strong>Телефон:</strong><br/>
							<span>8 (8662) 42-35-20</span>
						</Col>
					</Row>
				</ListGroup.Item>
				<ListGroup.Item>
					<Row>
						<Col sm={2} className="text-center">
							<Icon.EnvelopeAt width="1.75em" height="1.75em"/>
						</Col>
						<Col sm={10} className="text-start">
							<strong>E-mail:</strong><br/>
							<span>info.spartak-nalchik@mail.ru</span>
						</Col>
					</Row>
				</ListGroup.Item>
				<ListGroup.Item>
					<Row>
						<Col sm={2} className="text-center">
							<Icon.TelephoneFill width="1.75em" height="1.75em"/>
						</Col>
						<Col sm={10} className="text-start">
							<strong>Пресс-служба:</strong><br/>
							<span>+7 (938) 693-33-72</span>
						</Col>
					</Row>
				</ListGroup.Item>
				<ListGroup.Item>
					<Row>
						<Col sm={2} className="text-center">
							<Icon.EnvelopeAtFill width="1.75em" height="1.75em"/>
						</Col>
						<Col sm={10} className="text-start">
							<strong>Пресс-служба E-mail:</strong><br/>
							<span>press-spartaknalchik@mail.ru</span>
						</Col>
					</Row>
				</ListGroup.Item>
			</ListGroup>
		</Card>

	);
};

export default Contacts;