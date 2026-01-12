import React from 'react';
import iconFile from './assets/icons/icons.svg';
import Navbar from './components/layouts/Navbar';
import Header from './components/layouts/Header';
import Main from './components/layouts/Main';
import Footer from './components/layouts/Footer';

const App = () => {
	return (
		<div className="App">
			<object type="image/svg+xml" data={iconFile} aria-labelledby="hidden" hidden></object>
			<Navbar />
			<Header />
			<Main />
			<Footer />
		</div>
	);
};

export default App;