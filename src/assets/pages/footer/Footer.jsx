import { Container } from "react-bootstrap";

const Footer = ({ title }) => {
  return (
    <footer style={{ marginLeft: "50px", fontSize: "12px" }}>
      <Container>
        <h3>{title}</h3>
      </Container>
    </footer>
  );
};
export default Footer;
