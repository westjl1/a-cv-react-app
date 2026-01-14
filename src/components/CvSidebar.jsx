// import { useState } from "react";

function CvSidebar(props) {
  const sidebardData = props.props[0];

  const handleFormSubmit = (e) => {
    e.preventDefault();

    let updateSidebarData = {};

    Object.keys(sidebardData).forEach((key) => {
      updateSidebarData = {
        [key]: e.target[key].value,
        ...updateSidebarData,
      };
    });

    props.props[1](updateSidebarData);
  };

  return (
    <>
      <form
        action=""
        name="sidebar-form"
        id="sidebar-form"
        onSubmit={handleFormSubmit}
      >
        <fieldset>
          <h3>Contact</h3>
          <p>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={sidebardData.name}
            ></input>
          </p>
          <p>
            <label htmlFor="street">Street Address</label>
            <input
              type="text"
              name="street"
              defaultValue={sidebardData.street}
            ></input>
          </p>
          <p>
            <label htmlFor="city">City</label>
            <input
              type="text"
              name="city"
              defaultValue={sidebardData.city}
            ></input>
          </p>
          <p>
            <label htmlFor="state">State</label>
            <input
              type="text"
              name="state"
              maxLength={2}
              defaultValue={sidebardData.state}
            ></input>
          </p>
          <p>
            <label htmlFor="zip">Zip</label>
            <input
              type="text"
              name="zip"
              defaultValue={sidebardData.zip}
            ></input>
          </p>
          <p>
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              name="phone"
              defaultValue={sidebardData.phone}
            ></input>
          </p>
          <p>
            <label htmlFor="about">About Me</label>
            <textarea
              id="about"
              name="about"
              defaultValue={sidebardData.about}
            ></textarea>
          </p>
          <button type="submit" id="contact-about-submit">
            Submit
          </button>

          <h3>Employer</h3>
          <p>
            <label htmlFor="employerName">Employer Name</label>
            <input
              type="text"
              name="employerName"
              defaultValue={sidebardData.employerName}
            ></input>
          </p>
          <p>
            <label htmlFor="employerStreet">Employer St Address</label>
            <input
              type="text"
              name="employerStreet"
              defaultValue={sidebardData.employerStreet}
            ></input>
          </p>
          <p>
            <label htmlFor="employerCity">Employer City</label>
            <input
              type="text"
              name="employerCity"
              defaultValue={sidebardData.employerCity}
            ></input>
          </p>
          <p>
            <label htmlFor="employerState">Employer State</label>
            <input
              type="text"
              name="employerState"
              maxLength={2}
              defaultValue={sidebardData.employerState}
            ></input>
          </p>
          <p>
            <label htmlFor="employerZip">Employer Zip</label>
            <input
              type="text"
              name="employerZip"
              defaultValue={sidebardData.employerZip}
            ></input>
          </p>
          <p>
            <label htmlFor="employerPhone">Employer Phone</label>
            <input
              type="tel"
              name="employerPhone"
              defaultValue={sidebardData.employerPhone}
            ></input>
          </p>
          <p>
            <label htmlFor="employerDuties">Duties</label>
            <textarea
              id="employerDuties"
              name="employerDuties"
              defaultValue={sidebardData.employerDuties}
            ></textarea>
          </p>

          <button type="submit" id="employer-submit">
            Submit
          </button>

          <h3>Education</h3>
          <p>
            <label htmlFor="eduName">School</label>
            <input
              type="text"
              name="eduName"
              defaultValue={sidebardData.eduName}
            ></input>
          </p>
          <p>
            <label htmlFor="eduStreet">School St Address</label>
            <input
              type="text"
              name="eduStreet"
              defaultValue={sidebardData.eduStreet}
            ></input>
          </p>
          <p>
            <label htmlFor="eduCity">School City</label>
            <input
              type="text"
              name="eduCity"
              defaultValue={sidebardData.eduCity}
            ></input>
          </p>
          <p>
            <label htmlFor="eduState">School State</label>
            <input
              type="text"
              name="eduState"
              maxLength={2}
              defaultValue={sidebardData.eduState}
            ></input>
          </p>
          <p>
            <label htmlFor="eduZip">School Zip</label>
            <input
              type="text"
              name="eduZip"
              defaultValue={sidebardData.eduZip}
            ></input>
          </p>
          <p>
            <label htmlFor="eduPhone">School Phone</label>
            <input
              type="tel"
              name="eduPhone"
              defaultValue={sidebardData.eduPhone}
            ></input>
          </p>
          <p>
            <label htmlFor="eduDuties">School Info</label>
            <textarea
              id="eduDuties"
              name="eduDuties"
              defaultValue={sidebardData.eduDuties}
            ></textarea>
          </p>

          <button type="submit" id="education-submit">
            Submit
          </button>
        </fieldset>
      </form>
    </>
  );
}

export default CvSidebar;
