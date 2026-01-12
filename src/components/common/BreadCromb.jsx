import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import { Breadcrumb, BreadcrumbItem, Container, Row, Col } from 'react-bootstrap';
import './BreadCromb.css';

const BreadCromb = () => {
	return (
		<section className="breadcromb-area">
			<div className="breadcromb-box">
				<h2>404 page</h2>
				<Breadcrumb className="d-flex justify-content-center align-items-center">
					<BreadcrumbItem href="/">
						<Icon.House /> Главная
					</BreadcrumbItem>
					<BreadcrumbItem active>404 page</BreadcrumbItem>
				</Breadcrumb>
			</div>
		</section>
	);
};

export default BreadCromb;