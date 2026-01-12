import { Container, Row, Col } from 'react-bootstrap';

const Hero = () => {
	return (
		<Container fluid className="hero-container">
			{/* Верхняя шапка */}
			<Row className="header-row">
				<Col xs={1}></Col>
				<Col xs={10}>
					<h1 className="center-text">ПРЕДЫДУЩИЙ МАТЧ РАСПИСАНИЕ СЛЕДУЮЩИЙ МАТЧ</h1>
				</Col>
				<Col xs={1}></Col>
			</Row>
			
			{/* Основная секция с логотипами команд */}
			<Row className="main-section">
				<Col sm={1}></Col>
				
				<Col sm={3} className="team-logo">
					<img src="/path/to/logo-team1.png" alt="Logo Team 1"/>
				</Col>
				
				<Col sm={1}></Col>
				
				<Col sm={3} className="score-cell">
					<h2 className="big-number">3 : 3</h2>
				</Col>
				
				<Col sm={1}></Col>
				
				<Col sm={3} className="team-logo">
					<img src="/path/to/logo-team2.png" alt="Logo Team 2"/>
				</Col>
				
				<Col sm={1}></Col>
			</Row>
			
			{/* Дополнительная информация */}
			<Row className="info-section">
				<Col sm={1}></Col>
				
				<Col sm={10}>
					<ul className="list-unstyled">
						<li>Название команды 1</li>
						<li>Название команды 2</li>
						<li>Дата матча: 13 мая, 15:30</li>
						<li>Место проведения: Нальчик, Спартак</li>
					</ul>
				</Col>
				
				<Col sm={1}></Col>
			</Row>
		</Container>
	);
};

export default Hero;