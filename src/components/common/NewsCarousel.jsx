// Движение смены по одной карточки автоматически
import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';

const newsData = [
	{
		id: 1,
		title: 'Новость 1',
		subtitle: 'Автор: Иванов И.И.',
		date: '2 мая 2023',
		content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...'
	},
	{
		id: 2,
		title: 'Новость 2',
		subtitle: 'Автор: Петров П.П.',
		date: '5 июня 2023',
		content: 'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.'
	},
	{
		id: 3,
		title: 'Новость 3',
		subtitle: 'Автор: Сидоров С.С.',
		date: '1 июля 2023',
		content: 'Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.'
	},
	{
		id: 4,
		title: 'Новость 4',
		subtitle: 'Автор: Кузнецов К.К.',
		date: '15 сентября 2023',
		content: 'Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo.'
	},
	{
		id: 5,
		title: 'Новость 5',
		subtitle: 'Автор: Смирнов С.С.',
		date: '20 октября 2023',
		content: 'Morbi leo risus, porta ac consectetur ac, vestibulum at eros.'
	},
	{
		id: 6,
		title: 'Новость 6',
		subtitle: 'Автор: Николаев Н.Н.',
		date: '1 ноября 2023',
		content: 'Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere.'
	},
];

const NewsCarousel = () => {
	const [startIndex, setStartIndex] = useState(0);
	const totalCards = newsData.length;
	const visibleCount = 3; // Количество отображаемых карточек

	// Автоматически переключаем карточки каждые 3 секунды
	useEffect(() => {
		const timer = setInterval(() => {
			setStartIndex(prevIndex => (prevIndex + 1) % totalCards);
		}, 3000); // Время в миллисекундах (3 секунды)

		return () => clearInterval(timer); // Очистка интервала при выходе из компонента
	}, []); // Без зависимостей, интервал устанавливается один раз при монтировании компонента

	// Генерируем индексы для отображаемых карточек
	const displayedIndices = [];
	for (let i = 0; i < visibleCount; i++) {
		displayedIndices.push((startIndex + i) % totalCards);
	}

	return (
		<div className="p-3">
			<Row>
				{displayedIndices.map(index => (
					<Col key={newsData[index].id} md={4}>
						<Card className="shadow p-3 mb-3">
							<Card.Body>
								<Card.Title>{newsData[index].title}</Card.Title>
								<Card.Subtitle className="mb-2 text-muted">
									Автор: {newsData[index].subtitle}<br />
									Дата публикации: {newsData[index].date}
								</Card.Subtitle>
								<Card.Text>{newsData[index].content}</Card.Text>
								<Button variant="danger">Читать подробнее</Button>
							</Card.Body>
						</Card>
					</Col>
				))}
			</Row>
		</div>
	);
};

export default NewsCarousel;