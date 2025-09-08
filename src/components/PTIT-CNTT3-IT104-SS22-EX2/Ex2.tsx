import React from "react";
import Form from "react-bootstrap/Form";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Ex2() {
  return (
    <div style={{ width: "300px" }}>
      <Form.Control
        size="lg"
        type="text"
        placeholder="Input cỡ lớn"
        className="mb-3"
      />
      <Form.Control
        type="text"
        placeholder="Input cỡ trung bình"
        className="mb-3"
      />
      <Form.Control
        size="sm"
        type="text"
        placeholder="Input cỡ bé"
      />
    </div>
  );
}
