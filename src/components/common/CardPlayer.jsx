import { Container, Card, Row, Col, ListGroup } from 'react-bootstrap';
import rosterData from '../../data/rpl_2010_roster.json';

function CardPlayer() {
	return (
		<>
			{rosterData.roster.map((player, index) => (
				<Col key={index}>
					<Card className="text-center">
						<Card.Header as="h3" className="text-danger fst-italic">{player.number}</Card.Header>
						<Card.Img className="rounded-0" variant="top" src={player.photo_url} alt={`${player.full_name}'s photo`} style={{ width: 'auto', height: '240px', objectFit: 'cover' }} />
						<Card.Body>
							<Card.Title as="h3">{player.full_name}</Card.Title>
							<ListGroup className="list-group-flush">
								<ListGroup.Item>{player.nationality}</ListGroup.Item>
								<ListGroup.Item>{player.birth_date}</ListGroup.Item>
							</ListGroup>
						</Card.Body>
						<Card.Footer>
							<small className="text-body-secondary text-uppercase">{player.position}</small>
						</Card.Footer>
					</Card>
				</Col>
			))}
		</>
	);
}

export default CardPlayer;