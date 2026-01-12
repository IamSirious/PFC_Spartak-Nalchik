import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

import Contacts from '../common/Contacts';
import Map from '../common/Map';

const ContactsPage = () => {
	return (
		<>

		<nav aria-label="breadcrumb">
			<ol	class="breadcrumb breadcrumb-custom overflow-hidden text-center bg-body-tertiary border rounded-3">
				<li class="breadcrumb-item">
					<a class="link-body-emphasis fw-semibold text-decoration-none" href="/">
						<Icon.HouseDoorFill width="16" height="16"/> Главная
					</a>
				</li>
				<li class="breadcrumb-item active" aria-current="page">Контакты</li>
			</ol>
		</nav>

		<Row className="text-center">

			<Col sm={4}>
				<Contacts />
			</Col>
			
			<Col sm={8}>
				<Map />
			</Col>

		</Row>
			

		</>
	);
};

export default ContactsPage;