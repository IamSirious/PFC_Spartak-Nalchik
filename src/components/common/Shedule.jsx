import React, { useState, useEffect } from 'react';
import * as Icon from 'react-bootstrap-icons'
import { Container, Row, Table } from 'react-bootstrap';
import data from '../../data/rpl_2010_standings.json';

function Shedule() {
	const [tableData, setTableData] = useState(null);

	useEffect(() => {
		setTableData(data);
	}, []);

	if (!tableData) {
		return <div>Загрузка...</div>;
	}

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
						<li class="breadcrumb-item active" aria-current="page">Таблица</li>
					</ol>
				</nav>
			</Container>

			<section id="table" className="table">
				<div className="section-title">
					<h1>ТУРНИРНАЯ ТАБЛИЦА</h1>
				</div>
				<Row>
					<h4 className="text-center fst-italic text-uppercase">{tableData.league_name}&emsp;сезон: {tableData.season}</h4>
					<Table hover responsive>
						<thead>
							<tr>
								<th className="text-center text-light fs-5 py-3" style={{ backgroundColor: '#E61E26' }}>No</th>
								<th className="text-left text-light fs-5 py-3" style={{ backgroundColor: '#E61E26' }}>КОМАНДЫ</th>
								<th className="text-center text-light fs-5 py-3" style={{ backgroundColor: '#E61E26' }}>И</th>
								<th className="text-center text-light fs-5 py-3" style={{ backgroundColor: '#E61E26' }}>В</th>
								<th className="text-center text-light fs-5 py-3" style={{ backgroundColor: '#E61E26' }}>Н</th>
								<th className="text-center text-light fs-5 py-3" style={{ backgroundColor: '#E61E26' }}>П</th>
								<th className="text-center text-light fs-5 py-3" style={{ backgroundColor: '#E61E26' }}>МЯЧИ</th>
								<th className="text-center text-light fs-5 py-3" style={{ backgroundColor: '#E61E26' }}>ОЧКИ</th>
							</tr>
						</thead>
						<tbody>
							{data.standings.map((team) => (
								<tr key={team.rank}>
									<td className="text-center number">{team.rank} <i className="fa fa-caret-up" aria-hidden="true"></i></td>
									<td className="text-left fw-semibold">{team.team}</td>
									<td className="text-center">{team.played_games}</td>
									<td className="text-center">{team.wins}</td>
									<td className="text-center">{team.draws}</td>
									<td className="text-center">{team.losses}</td>
									<td className="text-center">{team.goals_scored}-{team.goals_conceded}</td>
									<td className="text-center">{team.points}</td>
								</tr>
							))}
						</tbody>
					</Table>
				</Row>
			</section>

		</>
	);
}

export default Shedule;