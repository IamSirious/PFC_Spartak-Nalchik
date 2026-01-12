import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import { Container, Row, Col } from 'react-bootstrap';


const Home = () => {
	return (

			<div>
				<h1 className="text-body-emphasis">Get started with Bootstrap</h1>
				<p className="fs-5 col-md-8">
					Quickly and easily get started with Bootstrap's compiled, production-ready files with this barebones example featuring some basic HTML and helpful links. Download all our examples to get started.
				</p>
				<div className="mb-5">
					<a href="#" className="btn btn-primary btn-lg px-4">Download examples</a>
				</div>
				<hr className="col-3 col-md-2 mb-5" />
				<div className="row g-5">
					<div className="col-md-6">
						<h2 className="text-body-emphasis">Starter projects</h2>
						<p>Ready to go beyond the starter template? Check out these open source projects that you can quickly duplicate to a new GitHub repository.</p>
						<ul className="list-unstyled ps-0">
							<li>
								<a className="icon-link mb-1" href="https://github.com/twbs/examples/tree/main/icons-font" target="_blank" rel="noopener noreferrer">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Bootstrap npm starter
								</a>
							</li>
							<li>
								<a className="icon-link mb-1" href="https://github.com/twbs/examples/tree/main/parcel" target="_blank" rel="noopener noreferrer">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Bootstrap Parcel starter
								</a>
							</li>
							<li>
								<a className="icon-link mb-1" href="https://github.com/twbs/examples/tree/main/vite" target="_blank" rel="noopener noreferrer">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Bootstrap Vite starter
								</a>
							</li>
							<li>
								<a className="icon-link mb-1" href="https://github.com/twbs/examples/tree/main/webpack" target="_blank" rel="noopener noreferrer">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Bootstrap Webpack starter
								</a>
							</li>
						</ul>
					</div>
					<div className="col-md-6">
						<h2 className="text-body-emphasis">Guides</h2>
						<p>Read more detailed instructions and documentation on using or contributing to Bootstrap.</p>
						<ul className="list-unstyled ps-0">
							<li>
								<a className="icon-link mb-1" href="../getting-started/introduction">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Bootstrap quick start guide
								</a>
							</li>
							<li>
								<a className="icon-link mb-1" href="../getting-started/webpack">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Bootstrap Webpack guide
								</a>
							</li>
							<li>
								<a className="icon-link mb-1" href="../getting-started/parcel">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Bootstrap Parcel guide
								</a>
							</li>
							<li>
								<a className="icon-link mb-1" href="../getting-started/vite">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Bootstrap Vite guide
								</a>
							</li>
							<li>
								<a className="icon-link mb-1" href="../getting-started/contribute">
									<svg className="bi" width="16" height="16" aria-hidden="true">
										<use xlinkHref="#arrow-right-circle" />
									</svg>
									Contributing to Bootstrap
								</a>
							</li>
						</ul>
					</div>
				</div>
			</div>

	);
};

export default Home;