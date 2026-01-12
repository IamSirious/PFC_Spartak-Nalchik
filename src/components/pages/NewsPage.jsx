import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import { Container } from 'react-bootstrap';

import CardMatch from '../common/CardMatch';
import MarqueeComponent from '../common/MarqueeComponent';
import NewsCarousel from '../common/NewsCarousel';

const NewsPage = () => {
	return (
		<>

			<Container>
				<nav aria-label="breadcrumb">
					<ol	className="breadcrumb breadcrumb-custom overflow-hidden text-center bg-body-tertiary border rounded-3">
						<li className="breadcrumb-item">
							<a className="link-body-emphasis fw-semibold text-decoration-none" href="/">
								<Icon.HouseDoorFill width="16" height="16"/> Главная
							</a>
						</li>
						<li className="breadcrumb-item active" aria-current="page">Новости</li>
					</ol>
				</nav>
			</Container>
			
			<CardMatch />
			<MarqueeComponent />
			<NewsCarousel />

		</>
	);
};

export default NewsPage;