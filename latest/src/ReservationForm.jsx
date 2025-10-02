// src/components/ReservationForm.jsx
import { Component } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
} from "react-bootstrap";

export default class ReservationForm extends Component {
  state = {
    reservation: {
      name: "",
      phone: "",
      numberOfPeople: "1",
      smoking: false,
      dateTime: "",
      specialRequests: "",
    },
    hasAlert: false,
    alertVariant: "info",
    alertMessage: "",
  };

  // i metodi delle classi vanno creati con arrow function
  // così da mantenere il valore del this che corrisponda a quello dell’istanza del componente
  handleFormReset = () => {
    this.setState({
      reservation: {
        name: "",
        phone: "",
        numberOfPeople: "1",
        smoking: false,
        dateTime: "",
        specialRequests: "",
      },
    });
  };

  // funzione generica per aggiornare una proprietà della prenotazione
  // ci richiede solo di specificare quale proprietà vogliamo modificare e con quale valore
  handleChange = (propertyName, propertyValue) => {
    this.setState({
      reservation: { ...this.state.reservation, [propertyName]: propertyValue },
    });
  };

  handleSubmit = (e) => {
    e.preventDefault(); // importantissimo evitare il refresh

    fetch("https://striveschool-api.herokuapp.com/api/reservation/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(this.state.reservation),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((savedReservation) => {
        this.setState({
          hasAlert: true,
          alertVariant: "success",
          alertMessage: "Prenotazione inviata con successo!",
        });
        // auto-hide dopo 5s
        setTimeout(
          () =>
            this.setState({
              hasAlert: false,
              alertVariant: "info",
              alertMessage: "",
            }),
          5000
        );
      })
      .catch((err) => {
        console.error(err);
        this.setState({
          hasAlert: true,
          alertVariant: "danger",
          alertMessage: "Errore nella prenotazione: " + err.message,
        });
      });
  };

  render() {
    const { reservation, hasAlert, alertVariant, alertMessage } = this.state;

    // esempio di controllo “corposo” usato nel render (come nello screenshot)
    const nameCheck =
      reservation.name.toLowerCase() === "armando" ||
      reservation.name.toLowerCase() === "astolfo";

    return (
      <Container>
        <Row className="justify-content-center mb-5">
          <Col xs={12} md={6}>
            <h2 className="display-3">Prenota un tavolo</h2>

            {/* alert che si visualizza solo quando hasAlert è true */}
            <Alert
              show={hasAlert}
              variant={alertVariant}
              onClose={() => this.setState({ hasAlert: false })}
              dismissible
              className="mt-3"
            >
              {alertMessage}
            </Alert>

            {/* opzionale: messaggio in base a nameCheck */}
            {nameCheck && (
              <Alert variant="warning" className="mt-3">
                Nome speciale rilevato!
              </Alert>
            )}

            <Form onSubmit={this.handleSubmit} className="mt-3">
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Nome</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Inserisci il tuo nome"
                  value={reservation.name}
                  onChange={(e) => this.handleChange("name", e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="phone">
                <Form.Label>Telefono</Form.Label>
                <Form.Control
                  type="tel"
                  placeholder="Inserisci il tuo numero"
                  value={reservation.phone}
                  onChange={(e) => this.handleChange("phone", e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="people">
                <Form.Label>Numero di persone</Form.Label>
                <Form.Control
                  type="number"
                  min={1}
                  value={reservation.numberOfPeople}
                  onChange={(e) =>
                    this.handleChange("numberOfPeople", e.target.value)
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="smoking">
                <Form.Check
                  type="checkbox"
                  label="Area fumatori"
                  checked={reservation.smoking}
                  onChange={(e) =>
                    this.handleChange("smoking", e.target.checked)
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="dateTime">
                <Form.Label>Data e ora</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={reservation.dateTime}
                  onChange={(e) => this.handleChange("dateTime", e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="specialRequests">
                <Form.Label>Richieste speciali</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={reservation.specialRequests}
                  onChange={(e) =>
                    this.handleChange("specialRequests", e.target.value)
                  }
                />
              </Form.Group>

              <div className="d-flex gap-2">
                <Button type="submit" variant="primary">
                  Invia prenotazione
                </Button>
                <Button type="button" variant="secondary" onClick={this.handleFormReset}>
                  Reset
                </Button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    );
  }
}
