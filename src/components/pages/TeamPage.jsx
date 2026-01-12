import React from 'react';
import * as Icon from 'react-bootstrap-icons'

import { Row } from 'react-bootstrap';
import CardPlayer from '../common/CardPlayer';

const TeamPage = () => {
	return (
		<>

			<nav aria-label="breadcrumb">
				<ol	class="breadcrumb breadcrumb-custom overflow-hidden text-center bg-body-tertiary border rounded-3">
					<li class="breadcrumb-item">
						<a class="link-body-emphasis fw-semibold text-decoration-none" href="/">
							<Icon.HouseDoorFill width="16" height="16"/> Главная
						</a>
					</li>
					<li class="breadcrumb-item active" aria-current="page">Команда</li>
				</ol>
			</nav>

			<div className="section-title">
				<h1>СОСТАВ КОМАНДЫ</h1>
			</div>
			
			<Row xs={1} md={4} className="g-4">

				<CardPlayer />

			</Row>

		</>
	);
};

export default TeamPage;