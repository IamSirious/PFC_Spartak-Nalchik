import Carousel from 'react-bootstrap/Carousel';

function HeroCarousel() {
	return (
		<Carousel slide={false}>
			<Carousel.Item>
				<img role="img" aria-label="banner_01" src="/assets/images/banner_01.png"/>
				<Carousel.Caption>
					<h3>First slide label</h3>
					<p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
				</Carousel.Caption>
			</Carousel.Item>
			<Carousel.Item>
				<img role="img" aria-label="banner_02" src="/assets/images/banner_02.png"/>
				<Carousel.Caption>
					<h3>Second slide label</h3>
					<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
				</Carousel.Caption>
			</Carousel.Item>
			<Carousel.Item>
				<img role="img" aria-label="banner_03" src="/assets/images/banner_03.png"/>
				<Carousel.Caption>
					<h3>Third slide label</h3>
					<p>
						Praesent commodo cursus magna, vel scelerisque nisl consectetur.
					</p>
				</Carousel.Caption>
			</Carousel.Item>
		</Carousel>
	);
}

export default HeroCarousel;