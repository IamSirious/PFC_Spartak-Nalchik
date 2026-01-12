import React from 'react';
import * as Icon from 'react-bootstrap-icons'
import '../../js/script';

const Navbar = () => {
	return (
		<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
			<div className="container">
				<div className="collapse navbar-collapse" id="navbarsExample07">
					<ul className="navbar-nav me-auto mb-2 mb-lg-0">
						<li className="nav-item">
							<a href="https://www.rfs.ru/" className="nav-link px-2">
								<img src="/assets/icons/rfs.svg" width="70" alt="РФС" title="РФС" />
							</a>
						</li>
						<li className="nav-item">
							<a href="https://premierliga.ru/" className="nav-link px-2">
								<img src="/assets/icons/rpl-bear.svg" width="70" height="30" alt="РПЛ" title="РПЛ" />
							</a>
						</li>
						<li className="nav-item">
							<a href="https://fnl.pro/pari" className="nav-link px-2">
								<img src="/assets/icons/fnl-pari.svg" width="70" alt="ФНЛ" title="ФНЛ" />
							</a>
						</li>
						<li className="nav-item">
							<a href="https://fnl.pro/leon-a" className="nav-link px-2">
								<img src="/assets/icons/leon-a.svg" width="70" alt="Вторая лига А" title="Вторая лига А" />
							</a>
						</li>
						<li className="nav-item">
							<a href="https://fnl.pro/leon-b" className="nav-link px-2">
								<img src="/assets/icons/leon-b.svg" width="70" alt="Вторая лига Б" title="Вторая лига Б" />
							</a>
						</li>
					</ul>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;