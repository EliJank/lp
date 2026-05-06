import { Container, Row, Col } from "react-bootstrap";
import './Gallery.scss';

const Gallery = ({title, description, images}) => {

return (
    <div className="gallery" id="galleryNac">
        <Container className='gallery__text'>
            <h1>{title}</h1>
            <p>{description}</p>
            <Row className="gallery__photo">
{
    images.map((image, key) => (
        <Col sm={4} key={key}>
            <img src={image.url} />
        </Col>
    ))
}
            </Row>
        </Container>

    </div>
)
}
export default Gallery;