import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
export default function Ex3() {
  return (
    <div>
      <h1>bai 3</h1>
      <div style={{ display: "flex", gap: "10px" }}>
        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src="https://cdn.tgdd.vn/Products/Images/44/197305/apple-macbook-air-mree2sa-a-i5-8gb-128gb-133-gold-7-2-600x600.jpg"
          />
          <Card.Body>
            <Card.Title>MacBook Air 2019</Card.Title>
            <Card.Text>
              The reason I am selling the machine is because it is too much
              power for what I need
            </Card.Text>
            <div
              style={{
                display: "flex",
                gap: "30px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button variant="primary">Xem chi tiet</Button>
              <p>30.000.000 đ</p>
            </div>
          </Card.Body>
        </Card>

        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src="https://ttcenter.com.vn/uploads/photos/1670486889_570_23eaf16908a1ad8517c7e8eaa3b599c1.jpg"
          />
          <Card.Body>
            <Card.Title>MacBook Air 2018</Card.Title>
            <Card.Text>
              The reason I am selling the machine is because it is too much
              power for what I need
            </Card.Text>
            <div
              style={{
                display: "flex",
                gap: "30px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Button variant="primary">Xem chi tiet</Button>
              <p>30.000.000 đ</p>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}