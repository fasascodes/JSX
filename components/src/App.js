import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { Card, Container } from "react-bootstrap";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

// Change this to your own first name
const firstName = "Noimot";

function App() {
  return (
    <Container className="my-5 d-flex flex-column align-items-center">

      <Card
        className="shadow-lg border-0 rounded-4 product-card"
        style={{ width: "25rem" }}
      >
        <Image />

        <Card.Body>

          <Name />

          <Price />

          <Description />

        </Card.Body>
      </Card>

      <div className="text-center mt-4">

        <h3>
          Hello, {firstName ? firstName : "there!"}
        </h3>

        {firstName && (
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="profile"
            className="profile-image"
          />
        )}

      </div>

    </Container>
  );
}

export default App;