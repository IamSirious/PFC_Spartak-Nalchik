import React from 'react';
import { Button } from 'react-bootstrap';
import './Button.css';

const CustomButton = ({ href, children }) => {
	return (
		<Button
			href={href}
			variant="outline-danger"
			size="sm"
			style={{
				borderWidth: '2px', // Толщина границы
				borderRadius: '20px 0 20px 0', // Убираем закругления
			}}
		>{children}
			<small>Подробнее</small>
		</Button>
	);
};

export default CustomButton;