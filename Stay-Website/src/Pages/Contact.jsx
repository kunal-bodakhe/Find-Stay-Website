import React from "react";
import mainlogo from "../assets/main-logo.png";
import Header from "../components/Header";

function Contact() {
  return (
    <>
      <Header />
      <div className="contact-page">
        <div className="contact-card">
          <img src={mainlogo} alt="StaysWithUS Logo" className="contact-logo" />

          <h1 className="company-name">StaysWithUS</h1>

          <div className="contact-info">
            <p>
              <strong>Contact Number:</strong> +91 70213 37133
            </p>

            <p>
              <strong>Email:</strong> kunalbodakhe1230@gmail.com
            </p>

            <p>
              <strong>Founder:</strong> Kunal Bodakhe
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
