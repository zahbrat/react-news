import { Component } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Badge,
  Button,
  ListGroup,
  Form,
} from "react-bootstrap";

export default class App extends Component {
  state = {
    items: {},
    id: 1,
    loading: true,
  };

  fetchData = async () => {
    try {
      this.setState({ loading: true });
      const response = await fetch(
        "https://hn.algolia.com/api/v1/items/" + this.state.id
      );
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const items = await response.json();
      this.setState({ items, loading: false });
    } catch (error) {
      console.error("Failed to fetch posts:", error);
      this.setState({ loading: false });
    }
  };

  componentDidMount() {
    this.fetchData(); 
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.id !== this.state.id) {
      this.fetchData(); 
    }
  }

  handleClick = () => this.setState({ id: Math.floor(Math.random() * 10) + 1 });

  render() {
    const { items, loading } = this.state;

    return (
      <Container className="py-5">
        <Card className="p-4 mb-4 bg-light shadow-sm">
          <Row className="align-items-center">
            <Col md={9}>
              <h1 className="mb-2">{items.title || "Завантаження..."}</h1>
              {!loading && (
                <div className="d-flex gap-2 flex-wrap align-items-center">
                  <Badge bg="primary">Автор: {items.author}</Badge>
                  <Badge bg="secondary">ID: {items.id}</Badge>
                  <Badge bg="success">Балів: {items.points}</Badge>
                  <Button
                    size="sm"
                    variant="outline-dark"
                    href={items.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Читати на оригіналі
                  </Button>
                </div>
              )}
            </Col>
            <Col md={3} className="text-md-end mt-3 mt-md-0">
              <small className="text-muted">Опубліковано:</small>
              <div className="h5 mb-0">
                {items.created_at ? items.created_at.slice(0, 10) : "..."}
              </div>
            </Col>
          </Row>
        </Card>

        <Row>
          <Col lg={8} className="mb-4">
            <Card className="mb-4 shadow-sm">
              <Card.Body>
                <h6>Мета-дані (JSON)</h6>
                <pre className="bg-dark text-light p-3 rounded">
                  {JSON.stringify(items, null, 2)}
                </pre>
              </Card.Body>
            </Card>

            <Card className="shadow-sm">
              <Card.Body>
                <h6>Дискусія</h6>
                <p>
                  <em>Коментовано 0 разів</em>
                </p>
                <Form className="d-flex gap-2">
                  <Form.Control placeholder="Написати коментар..." />
                  <Button>Надіслати</Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title>Швидкі дії</Card.Title>
                <p className="small">Кнопки для взаємодії з історією.</p>
                <div className="d-grid gap-2">
                  <Button variant="outline-primary">Відмітити як цікаву</Button>
                  <Button variant="outline-success">Поділитись</Button>
                  <Button
                    variant="outline-secondary"
                    onClick={this.handleClick}
                  >
                    Приведіть до іншої статтї!
                  </Button>
                </div>
              </Card.Body>
            </Card>

            <Card className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title>Інформація</Card.Title>
                <ul className="list-unstyled small mb-0">
                  <li>Тип: {items.type}</li>
                  <li>Story ID: {items.story_id}</li>
                  <li>Children: {items.children?.length || 0}</li>
                </ul>
              </Card.Body>
            </Card>

            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>Інші пости</Card.Title>
                <ListGroup variant="flush">
                  <ListGroup.Item>How to Start — Paul</ListGroup.Item>
                  <ListGroup.Item>
                    Why Startups Fail — Case Study
                  </ListGroup.Item>
                  <ListGroup.Item>Funding 101 — Quick Guide</ListGroup.Item>
                </ListGroup>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <footer className="mt-5 text-center small text-muted">
          • ІД статті: {items.id || "?"}
        </footer>
      </Container>
    );
  }
}
