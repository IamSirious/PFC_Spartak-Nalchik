import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import { Container, Row, Col, Image } from 'react-bootstrap';

const AboutPage = () => {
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
						<li class="breadcrumb-item active" aria-current="page">История</li>
					</ol>
				</nav>
			</Container>

			<section id="about" className="about">
				<Container>
					<div className="section-title">
						<h2>О КЛУБЕ</h2>
					</div>
					<Row>
						<Col lg={6} className="order-1 order-lg-2" data-aos="fade-left">
							<figure className="figure">
								<img
									src="assets/images/about.jpg"
									className="figure-img img-fluid rounded"
									alt="About Image"
								/>
								<figcaption className="figure-caption text-end text-danger">
									<Icon.Wikipedia width="16" height="16"/> <a class="link-danger link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover" href="https://ru.wikipedia.org/wiki/%D0%A1%D0%BF%D0%B0%D1%80%D1%82%D0%B0%D0%BA-%D0%9D%D0%B0%D0%BB%D1%8C%D1%87%D0%B8%D0%BA">Подробнее об истории</a>
								</figcaption>
							</figure>
						</Col>
						<Col lg={6} className="pt-4 pt-lg-0 order-2 order-lg-1 content" data-aos="fade-right">
							<h3>«Спартак-Нальчик» основан в 1935 году.</h3>
							<p className="fst-italic">
								Начинал свой путь в региональных турнирах, а с 1959 года вошел в систему чемпионатов СССР, начав с класса «Б».
								Позже, после распада Советского Союза, продолжил выступления в российском футболе.
							</p>
							<strong className="text-decoration-underline">Основные этапы развития:</strong>
								<p><i class="bi bi-check-circle text-danger"> </i><b>1959–1965 гг.</b> — Участие в классе «Б» и первые успехи, включая победу в зональном турнире РСФСР и выход в класс «А».</p>
								<p><i class="bi bi-check-circle text-danger"> </i><b>1966–1976 гг.</b> — Выступления во второй группе класса «А», стабильные средние позиции в турнирных таблицах.</p>
								<p><i class="bi bi-check-circle text-danger"> </i><b>1977–1980 гг.</b> — Период колебаний, чередующихся успехов и вылетов из высших дивизионов.</p>
								<p><i class="bi bi-check-circle text-danger"> </i><b>1992–2005 гг.</b> — Возврат в первую лигу и дальнейшие успехи, среди которых - выход в Премьер-лигу.</p>
								<p><i class="bi bi-check-circle text-danger"> </i><b>2006–2012 гг.</b> — Дебютный год в Премьер-лиге получился достаточто успешным, а некоторые результаты для многих неожиданными. Шестое место в 2010 году впечатляет, так как большую часть дистанции чемпионата команда была в четверке лучших.</p>
								<p><i class="bi bi-check-circle text-danger"> </i><b>2012–2014 гг.</b> — Переход в Футбольную национальную лигу, финансовые трудности и снятие команды с турниров.</p>
							<p className="fst-italic">
								Ключевыми фигурами в развитии клуба являются президенты и менеджеры, среди которых президент Арсен Каноков, генеральный директор Владимир Балов и главный тренер Юрий Красножан, который привел команду к успехам в Премьер-лиге.
								Сегодня клуб испытывает финансовые трудности, однако сохраняет культурное наследие и популярность в регионе.
							</p>
						</Col>
					</Row>
				</Container>
			</section>

		</>
	);
};

export default AboutPage;