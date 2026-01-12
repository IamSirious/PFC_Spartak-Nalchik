import React from 'react';
import * as Icon from 'react-bootstrap-icons';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import matchData from '../../data/rpl_2010_results.json'; // Данные матчей
import teamLogos from '../../data/rpl_2010_teams.json'; // Логотипы команд

// Вспомогательная функция для нахождения логотипа команды по названию
const findTeamLogoUrlByName = (name) => {
	const foundTeam = teamLogos.teams.find(team => team.name === name);
	return foundTeam ? foundTeam.logo_url : null;
};

const MatchList = () => {
	return (
		<>
			<Container>
			
				<div className="section-title">
					<h1>РЕЗУЛЬТАТЫ МАТЧЕЙ</h1>
					<h4 className="text-center fst-italic text-uppercase">{matchData.league}&emsp;сезон: {matchData.year}</h4>
				</div>
				<Row>
				{matchData.matches.map((match, index) => (
					<Row key={index} className="align-items-center p-2 m-2 border border-start-0 border-end-0 row-hoverable">
						<Col md={1} as="h5" className="text-center text-danger fst-italic">{match.round}</Col>
						<Col md={1} className="text-center">
							<span style={{ whiteSpace: 'nowrap' }}>
								{`${match.date.day} ${match.date.month}`}
							</span>
						</Col>
						<Col md={2} className="text-center fw-semibold">{match.home_team}</Col>
						<Col md={1} className="text-center">
							<Image
								alt={`${match.home_team} logo`}
								height={50}
								width={50}
								src={findTeamLogoUrlByName(match.home_team)} // Получение логотипа по имени команды-хозяйки
							/>
						</Col>
						<Col md={1} className="text-center">
							<h4 className="mb-0">{`${match.score_home} : ${match.score_away}`}</h4>
						</Col>
						<Col md={1} className="text-center">
							<Image
								alt={`${match.away_team} logo`}
								height={50}
								width={50}
								src={findTeamLogoUrlByName(match.away_team)} // Получение логотипа по имени команды-гостя
							/>
						</Col>
						<Col md={2} className="text-center fw-semibold">{match.away_team}</Col>
						<Col md={3} className="text-center">
							<Button variant="danger" type="button" size="sm">
								<small>Подробнее</small>
							</Button>
						</Col>
					</Row>
				))}
				</Row>
			</Container>
		</>
	);
};

export default MatchList;