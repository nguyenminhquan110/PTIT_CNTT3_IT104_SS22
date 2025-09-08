import React from "react";
import Alert from "react-bootstrap/Alert";
export default function Ex5() {
  return (
    <div>
      <h1>bai 5</h1>
      <>
        {["success", "danger", "warning"].map((variant) =>
          variant === "success" ? (
            <Alert key={variant} variant={variant}>
              them tai khoan thanh cong
            </Alert>
          ) : variant === "danger" ? (
            <Alert key={variant} variant={variant}>
              them tai khoan that bai
            </Alert>
          ) : (
            <Alert key={variant} variant={variant}>
              ten khong duoc bo trong
            </Alert>
          )
        )}
      </>
    </div>
  );
}