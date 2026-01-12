import React from 'react';
import './Button.css';

const Button = ({ children, onClick }) => {
	return (
		<button className="main_btn text-uppercase" onClick={onClick}>{children}</button>
	);
};

export default Button;