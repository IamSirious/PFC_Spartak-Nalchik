import React from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

import Carousel from '../common/Carousel';
import Hero from '../common/Hero';

import HomePage from '../pages/HomePage';
import NewsPage from '../pages/NewsPage';
import MatchesPage from '../pages/MatchesPage';
import ShedulePage from '../pages/ShedulePage';
import TeamPage from '../pages/TeamPage';
import GalleryPage from '../pages/GalleryPage';
import AboutPage from '../pages/AboutPage';
import ContactsPage from '../pages/ContactsPage';
import OtherPage from '../pages/OtherPage';
import PartnersPage from '../pages/PartnersPage';

const Main = () => {
	return (
		<Router>

			{location.pathname === '/' ? <Carousel /> : <Hero />}
			<main className="container">
				<section className="py-5">

					<Routes>
						<Route path="/" element={<HomePage />} />
						<Route path="/news" element={<NewsPage />} />
						<Route path="/matches" element={<MatchesPage />} />
						<Route path="/shedule" element={<ShedulePage />} />
						<Route path="/team" element={<TeamPage />} />
						<Route path="/gallery" element={<GalleryPage />} />
						<Route path="/about" element={<AboutPage />} />
						<Route path="/contacts" element={<ContactsPage />} />
						<Route path="/other" element={<OtherPage />} />
						<Route path="/partners" element={<PartnersPage />} />
					</Routes>
					
				</section>
			</main>
		</Router>
	);
};

export default Main;