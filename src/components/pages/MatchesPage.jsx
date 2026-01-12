import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import MatchList from '../common/MatchList';

const MatchesPage = () => {
	return (
		<>

			<nav aria-label="breadcrumb">
				<ol	class="breadcrumb breadcrumb-custom overflow-hidden text-center bg-body-tertiary border rounded-3">
					<li class="breadcrumb-item">
						<a class="link-body-emphasis fw-semibold text-decoration-none" href="/">
							<Icon.HouseDoorFill width="16" height="16"/> Главная
						</a>
					</li>
					<li class="breadcrumb-item active" aria-current="page">Матчи</li>
				</ol>
			</nav>

			<MatchList />

		</>
	);
};

export default MatchesPage;