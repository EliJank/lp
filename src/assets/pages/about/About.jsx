import { Container, Row, Col } from "react-bootstrap";
import aboutImg from "../../../../src/about.jpg";
import { BsCheck } from "react-icons/bs";
import './About.scss';

const About = ({ title, description, sTitle, sItems }) => {
  return (
    <div id="about-us" className="about">
      <Container>
        <Row>
          <Col>
            <img src={aboutImg} />
          </Col>
          <Col>
            <h1>{title}</h1>
            <p>{description}</p>
            <h3>{sTitle}</h3>
            <div style={{display: 'flex', flexWrap: 'wrap'}}>
              {sItems.map((item, key) => (
                <Col sm={6} key={key}>
                    <BsCheck/> {item}
                </Col>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
export default About;
