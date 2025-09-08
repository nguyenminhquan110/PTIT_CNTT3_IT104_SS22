import React from 'react'
import Toast from "react-bootstrap/Toast";
export default function Ex7() {
  return (
    <div>
      <Toast>
        <Toast.Header>
          <img src="holder.js/20x20?text=%20" className="rounded me-2" alt="" />
          <strong className="me-auto">Canh bao</strong>
          
        </Toast.Header>
        <Toast.Body>loi ket noi may chu</Toast.Body>
      </Toast>
    </div>
  );
}