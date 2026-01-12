import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import { Container, Row, Col, ButtonGroup, Button } from 'react-bootstrap';

const HomePage = () => {
	return (
		<>
			

			<div>
				<h1 className="text-body-emphasis">О клубе</h1>
				<p className="fs-5 col-md-8">
					«Спарта́к-На́льчик» — российский профессиональный футбольный клуб из Нальчика, основанный в 1935 году.
					Домашние матчи проводит на стадионе «Спартак».
					Наивысшие достижения — 6-е место в премьер-лиге в сезоне 2010 года, а также выход в четвертьфинал кубка России 2007/08.
				</p>
				<div className="mb-5">

					<ButtonGroup>
						<Button href="/about"
							style={{
								backgroundColor: 'red',
								borderTopRightRadius: 0,
								borderBottomRightRadius: 0,
								borderWidth: '2px 0px 2px 2px',
								borderStyle: 'solid',
								borderColor: 'red transparent red red',
							}}
						>
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-c-square" viewBox="0 0 16 16">
								<path d="M8.146 4.992c-1.212 0-1.927.92-1.927 2.502v1.06c0 1.571.703 2.462 1.927 2.462.979 0 1.641-.586 1.729-1.418h1.295v.093c-.1 1.448-1.354 2.467-3.03 2.467-2.091 0-3.269-1.336-3.269-3.603V7.482c0-2.261 1.201-3.638 3.27-3.638 1.681 0 2.935 1.054 3.029 2.572v.088H9.875c-.088-.879-.768-1.512-1.729-1.512"></path>
								<path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm15 0a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1z"></path>
							</svg>
						</Button>
						<Button href="/about"
							style={{
								backgroundColor: 'white',
								borderTopLeftRadius: 0,
								borderBottomLeftRadius: 0,
								borderWidth: '2px',
								borderStyle: 'solid',
								borderColor: 'red',
								color: 'red',
							}}
						>
							Основные этапы
						</Button>
					</ButtonGroup>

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
		</>
	);
};

export default HomePage;