import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import '../../js/script';

const Header = () => {
	return (
		<header className="header-sticky">
			<div className="px-3 py-2 text-bg-red border-bottom">
				<div className="container-fluid">
					<div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start">
						<a href="/" className="d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none">
							<img width="60" height="60" role="img" aria-label="Logo" src="/assets/icons/club_nal.svg"/>
						</a>
						
						<ul className="nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small">
							<li>
								<a href="news" className="nav-link text-white text-center">
									<Icon.Newspaper size={32} className="d-block mx-auto mb-1"/><p className="m-0">Новости</p>
								</a>
							</li>
							<li>
								<a href="matches" className="nav-link text-white text-center">
									<Icon.Calendar4Week size={32} className="d-block mx-auto mb-1"/><p className="m-0">Матчи</p>
								</a>
							</li>
							<li>
								<a href="shedule" className="nav-link text-white text-center">
									<Icon.Table size={32} className="d-block mx-auto mb-1"/><p className="m-0">Таблица</p>
								</a>
							</li>
							<li>
								<a href="team" className="nav-link text-white text-center">
									<Icon.People size={32} className="d-block mx-auto mb-1"/><p className="m-0">Команда</p>
								</a>
							</li>
							<li>
								<a href="gallery" className="nav-link text-white text-center">
									<Icon.Images size={32} className="d-block mx-auto mb-1"/><p className="m-0">Галерея</p>
								</a>
							</li>
							<li>
								<a href="about" className="nav-link text-white text-center">
									<Icon.BookHalf size={32} className="d-block mx-auto mb-1"/><p className="m-0">История</p>
								</a>
							</li>
							<li>
								<a href="partners" className="nav-link text-white text-center">
									<Icon.Award size={32} className="d-block mx-auto mb-1"/><p className="m-0">Партнеры</p>
								</a>
							</li>
							<li>
								<a href="contacts" className="nav-link text-white text-center">
									<Icon.MailboxFlag size={32} className="d-block mx-auto mb-1"/><p className="m-0">Контакты</p>
								</a>
							</li>
							<li>
								<a href="other" className="nav-link text-white text-center">
									<Icon.Journals size={32} className="d-block mx-auto mb-1"/><p className="m-0">Другое</p>
								</a>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;