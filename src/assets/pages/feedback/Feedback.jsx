import { Col, Container, Row } from "react-bootstrap";
import './Feedback.scss';

const Feedback = (props) => {
  return (
    <div id="feedbackNav" className="feedback">
      <Container>
        <h1>{props.title}</h1>

        <Row className='feedback-card'>
          {props.feedbacks.map((item, key) => (
            <Col md={4} key={key}>
              <Row className='feedback-one'>
                <Col md={4}>
                  <img src={item.url} />
                </Col>
                <Col md={12}>
                 <h4>{item.client}</h4>
                  <p>{item.feedBack}</p>
                </Col>
              </Row>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};
export default Feedback;
