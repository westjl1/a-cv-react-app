import { useState } from "react";

import CvHeader from "./components/CvHeader";
import CvSidebar from "./components/CvSidebar";

import "./styles/App.css";

function App() {
  // const [count, setCount] = useState(0);
  const [sidebarData, setSidebarData] = useState({
    name: "Bill Bob",
    street: "A Street Somewhere",
    city: "Las Angeles",
    state: "CA",
    zip: "12345",
    phone: "2025553123",
    about:
      "dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempo incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex e commodo consequat.",
    employerName: "Employer Name",
    employerStreet: "Employer Street",
    employerCity: "Employer City",
    employerState: "CA",
    employerZip: "12345",
    employerPhone: "2025553678",
    employerDuties:
      "dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempo incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex e commodo consequat.",
    eduName: "School Name",
    eduStreet: "School Street",
    eduCity: "School City",
    eduState: "CA",
    eduZip: "12345",
    eduPhone: "2035556456",
    eduDuties:
      "dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempo incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex e commodo consequat.",
  });

  return (
    <div className="cv-container">
      <div className="cv-header">
        <CvHeader />
      </div>
      <div className="cv-sidebar">
        <CvSidebar props={[sidebarData, setSidebarData]} />
      </div>
      <div className="cv-content">
        <div className="page">
          <h3>Contact</h3>
          <div>{sidebarData.name}</div>
          <div>{sidebarData.street}</div>
          <div>
            {sidebarData.city}, {sidebarData.state} {sidebarData.zip}
          </div>
          <div>{sidebarData.phone}</div>
          <hr></hr>
          <h3>About Me</h3>
          {sidebarData.about}
          <hr></hr>
          <h3>Employer</h3>
          <div>{sidebarData.employerName}</div>
          <div>{sidebarData.employerStreet}</div>
          <div>
            {sidebarData.employerCity}, {sidebarData.employerState}{" "}
            {sidebarData.employerZip}
          </div>
          <div>{sidebarData.employerPhone}</div>
          <h5>Duties</h5>
          <p>{sidebarData.employerDuties}</p>
          <h3>Education</h3>
          <div>{sidebarData.eduName}</div>
          <div>{sidebarData.eduStreet}</div>
          <div>
            {sidebarData.eduCity}, {sidebarData.eduState} {sidebarData.eduZip}
          </div>
          <div>{sidebarData.eduPhone}</div>
          <h5>Duties</h5>
          <p>{sidebarData.eduDuties}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
