import React from 'react';
import * as Icon from 'react-bootstrap-icons'

import { Container, Row, Col, Card, BlockQuote, Figure } from 'react-bootstrap';

const GalleryPage = () => {
	return (
		<>

			<Container>
				<nav aria-label="breadcrumb">
					<ol	class="breadcrumb breadcrumb-custom overflow-hidden text-center bg-body-tertiary border rounded-3">
						<li class="breadcrumb-item">
							<a class="link-body-emphasis fw-semibold text-decoration-none" href="/">
								<Icon.HouseDoorFill width="16" height="16"/> Главная
							</a>
						</li>
						<li class="breadcrumb-item active" aria-current="page">Галерея</li>
					</ol>
				</nav>

				<div className="section-title">
					<h1>ФОТОГАЛЕРЕЯ</h1>
				</div>

				<Row data-masonry='{"percentPosition": true}'>
					<Col sm={6} lg={4} mb={4}>
						<Card>
							<Card.Img
								variant="top"
								src="/assets/images/photonews_din_02.jpg"
								aria-label="Placeholder: Card image"
							/>
						</Card>
					</Col>
					<Col sm={6} lg={4} mb={4}>
						<Card className="p-3">
							<Card.Img
								variant="top"
								src="/assets/images/photonews_loko_02.jpg"
								aria-label="Placeholder: Card image"
							/>
							<Figure>
								<blockquote className="blockquote">
									<p>A well-known quote, contained in a blockquote element.</p>
								</blockquote>
								<figcaption className="blockquote-footer mb-0 text-body-secondary">
									Someone famous in{' '}
									<cite title="Source Title">Source Title</cite>
								</figcaption>
							</Figure>
						</Card>
					</Col>
					<Col sm={6} lg={4} mb={4}>
						<Card>
							<Card.Img
								variant="top"
								src="/assets/images/photonews_spa_01.jpg"
								aria-label="Placeholder: Image cap"
							/>
							<Card.Body>
								<Card.Title>Card title that wraps to a new line</Card.Title>
								<Card.Text>
									This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
								</Card.Text>
							</Card.Body>
						</Card>
					</Col>
					<Col sm={6} lg={4} mb={4}>
						<Card className="text-bg-secondary text-center p-3">
							<Card.Img
								variant="top"
								src="/assets/images/photonews_zenit_02.jpg"
								aria-label="Placeholder: Card image"
							/>
							<Figure>
								<blockquote className="blockquote">
									<p>A well-known quote, contained in a blockquote element.</p>
								</blockquote>
								<figcaption className="blockquote-footer mb-0 text-white">
									Someone famous in{' '}
									<cite title="Source Title">Source Title</cite>
								</figcaption>
							</Figure>
						</Card>
					</Col>
					<Col sm={6} lg={4} mb={4}>
						<Card>
							<Card.Img
								variant="top"
								src="/assets/images/photonews_zenit_05.jpg"
								aria-label="Placeholder: Image cap"
							/>
							<Card.Body>
								<Card.Title>Card title that wraps to a new line</Card.Title>
								<Card.Text>
									This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
								</Card.Text>
							</Card.Body>
						</Card>
					</Col>
					<Col sm={6} lg={4} mb={4}>
						<Card>
							<Card.Img
								variant="top"
								src="/assets/images/photonews_din_03.png"
								aria-label="Placeholder: Card image"
							/>
						</Card>
					</Col>
					<Col sm={6} lg={4} mb={4}>
						<Card className="p-3 text-end">
							<Card.Img
								variant="top"
								src="/assets/images/photonews_loko_03.jpg"
								aria-label="Placeholder: Card image"
							/>
							<Figure>
								<blockquote className="blockquote">
									<p>A well-known quote, contained in a blockquote element.</p>
								</blockquote>
								<figcaption className="blockquote-footer mb-0 text-body-secondary">
									Someone famous in{' '}
									<cite title="Source Title">Source Title</cite>
								</figcaption>
							</Figure>
						</Card>
					</Col>
					<Col sm={6} lg={4} mb={4}>
						<Card className="p-3">
							<Card.Img
								variant="top"
								src="/assets/images/photonews_spa_01.jpg"
								aria-label="Placeholder: Card image"
							/>
							<Figure>
								<blockquote className="blockquote">
									<p>A well-known quote, contained in a blockquote element.</p>
								</blockquote>
								<figcaption className="blockquote-footer mb-0 text-body-secondary">
									Someone famous in{' '}
									<cite title="Source Title">Source Title</cite>
								</figcaption>
							</Figure>
						</Card>
					</Col>
				</Row>
			</Container>
		</>
	);
};

export default GalleryPage;