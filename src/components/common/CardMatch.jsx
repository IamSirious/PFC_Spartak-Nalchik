import * as Icon from 'react-bootstrap-icons'
import { Container, Card, Row, Col } from 'react-bootstrap';

function MatchCard() {
	return (
		<div class="row row-cols-1 row-cols-md-3 p-3 text-center">
			<Col>
				<Card className="text-center vertical-line-container">
					<Card.Header className="text-center">28 ТУР | 11.11 | РПЛ</Card.Header>
					<Card.Body>

						<Row>
							<Col>
								<Card.Img src="/assets/icons/club_nal.svg" className="img-fluid" alt="..." />
								<Row className="justify-content-center fs-5 fw-bold">СПАРТАК</Row>
							</Col>
							<Col className="align-self-center text-center">
								<Row>
									<div className="match-score">
										<span className="match-score-number fs-1 p-2">1</span>
										<span class="circle-with-dots"></span>
										<span className="match-score-number fs-1 p-2">1</span>
									</div>
								</Row>
							</Col>
							<Col>
								<Card.Img src="/assets/icons/club_cska.svg" className="img-fluid" alt="..." />
								<Row className="justify-content-center fs-5 fw-bold">ЦСКА</Row>
							</Col>
						</Row>

					</Card.Body>
					<Card.Footer className="text-muted text-center">Матч завершен</Card.Footer>
				</Card>
			</Col>
		</div>
	);
}

export default MatchCard;