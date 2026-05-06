import { Col, Container, Row } from "react-bootstrap";
import * as icons from "react-icons/bs";
import "./Features.scss";

const Features = (props) => {
  return (
    <div id="features" className="features">
      <Container>
        <h1 className="features__title">{props.title}</h1>
        <Row>
          {props.featuresItems.map((item, key) => (
            <Col key={key}>
              <span className="features__icon">{icons[item.icon]()}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};
export default Features;
