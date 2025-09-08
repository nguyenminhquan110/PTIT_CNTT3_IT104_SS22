import Dropdown from "react-bootstrap/Dropdown";
export default function Ex4() {
  return (
    <div>
        <h1>bai 4</h1>
      <Dropdown>
        <Dropdown.Toggle variant="" id="dropdown-basic">
          Nguyen Van nam
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item href="#/action-1">cai dat</Dropdown.Item>
          <Dropdown.Item href="#/action-2">doi mat khau</Dropdown.Item>
          <Dropdown.Item href="#/action-3">dang </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
}