import { Container, Row, Col } from "react-bootstrap";
import './Contacts.scss';

const Contacts = (props) => {

    return (
        <div id="contacts">
            <Container className="clients-2">
                <h1>{props.title}</h1>
                <Row className='column'>
                    <Col md={8}>
                    <p className='descr'>{props.description}</p>
                    </Col>
                    <Col md={4}>
                    <h3>{props.contactInfo.title}</h3>
                      <p>{props.contactInfo.address}</p>
                        <p>{props.contactInfo.phone}</p>
                          <p>{props.contactInfo.email}</p>
                    </Col>
                </Row>
                <Row className='icons'>
                    {
                        props.socialIcons.map((NavItem, key) => (
                            <Col key={key}>{NavItem.icon}</Col>
                        ))
                    }
                </Row>
            </Container>
        </div>
    )
}
export default Contacts;