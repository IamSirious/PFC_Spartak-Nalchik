import React from 'react';
import * as Icon from 'react-bootstrap-icons';
import RotateImg from '../common/RotateImg';

import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
	return (
		<div class="container-fluid px-5 text-bg-red">
			<footer class="pt-5">
				<div class="row">
					<div class="col-md-5 offset-md-1 mb-3">
						<RotateImg />
					</div>
					<div class="col-6 col-md-2 mb-3">
						<h5>Section</h5>
						<ul class="nav flex-column">
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Новости</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Матчи</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Таблица</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Команда</a>
							</li>
						</ul>
					</div>
					<div class="col-6 col-md-2 mb-3">
						<h5>Section</h5>
						<ul class="nav flex-column">
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Новости</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Матчи</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Таблица</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Команда</a>
							</li>
						</ul>
					</div>
					<div class="col-6 col-md-2 mb-3">
						<h5>Section</h5>
						<ul class="nav flex-column">
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Новости</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Матчи</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Таблица</a>
							</li>
							<li class="nav-item mb-2">
								<a href="#" class="nav-link p-0 text-body-secondary">Команда</a>
							</li>
						</ul>
					</div>

				</div>
				<div class="d-flex flex-column flex-sm-row justify-content-between py-4 border-top">
					<p>© 2025 Company, Inc. All rights reserved.</p>
					<ul class="list-unstyled d-flex">
						<li class="ms-3">
							<a class="link-body-emphasis" href="#" aria-label="Instagram">
								
							</a>
						</li>
						<li class="ms-3">
							<a class="link-body-emphasis" href="#" aria-label="Facebook">
							
							</a>
						</li>
					</ul>
				</div>
			</footer>
		</div>
	);
};

export default Footer;