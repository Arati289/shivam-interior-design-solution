
import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const branches = [
    {
      name: "Shivam Interior Furniture & Manufacturing",
      address:
        "Shop No. 5, Bhandare Corner, Dr. Patil College Road, Sector 32A, Ravet, Pimpri-Chinchwad, Maharashtra, India.",
      phones: ["9767462296"],
    },
    {
      name: "Shivam Kitchen Decor",
      address:
        "Shop No. 1, N Square, Talegaon-Chakan Highway, Near Baladore Gate, Talegaon Dabhade, Maharashtra, India.",
      phones: ["9767462296", "8875599032"],
    },
    {
      name: "Shivam Wooden Furniture",
      address:
        "S. No. 03, Elite World, Laxmi Valley Colony, Opp. Run Square Multiplex, Talegaon Dabhade, Maharashtra, India.",
      phones: ["9307290624"],
    },
    {
      name: "Shivam Interior Studio",
      address:
        "Shop No. 24, Aundh-Ravet BRTS Road, Ravet, Pimpri-Chinchwad, Maharashtra 412101, India. JPVW+GWH.",
      phones: ["9510666393", "9209542595"],
    },
    {
      name: "Shivam Interior Manufacturer",
      address:
        "Sr. 78, GD 1, Ashok Nagar Road, Ashok Nagar, Tathawade, Pimpri-Chinchwad, Maharashtra 411033, India.",
      phones: ["9699276319"],
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.name.trim() === "" ||
      formData.phone.trim() === "" ||
      formData.service === "" ||
      formData.message.trim() === ""
    ) {
      alert("Please fill all the fields.");
      return;
    }

    const phone = formData.phone.replace(/\D/g, "");

    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    const message =
      "Hello Shivam Interior Design Solution,\n\n" +
      "I would like to enquire about an interior design project.\n\n" +
      "Name: " + formData.name + "\n" +
      "Phone: " + formData.phone + "\n" +
      "Service: " + formData.service + "\n\n" +
      "Project Details:\n" + formData.message +
      "\n\nPlease contact me regarding this enquiry.";

    const whatsappNumber = "919767462242";

    const whatsappURL =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(message);

    window.location.href = whatsappURL;
  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <section className="new-contact-hero">
        <div className="new-contact-overlay">
          <div className="container">
            <div className="new-contact-hero-content">

              <span className="contact-mini-title">
                LET'S CREATE TOGETHER
              </span>

              <h1>
                Let's Design
                <br />
                Something Beautiful.
              </h1>

              <p>
                Tell us about your dream space and let our
                team bring your vision to life with thoughtful
                and beautiful interior design.
              </p>

              <div className="hero-contact-buttons">
                <a
                  href="https://wa.me/919767462242"
                  target="_blank"
                  rel="noreferrer"
                  className="hero-whatsapp-btn"
                >
                  WhatsApp Us →
                </a>

                <a
                  href="mailto:info@shivaminteriors.com"
                  className="hero-mail-btn"
                >
                  Send Email →
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="new-contact-section">
        <div className="container">
          <div className="row g-5 align-items-start">

            {/* LEFT SIDE */}
            <div className="col-lg-5">

              <span className="new-section-label">
                CONTACT US
              </span>

              <h2 className="new-contact-title">
                Start Your
                <br />
                Interior Journey
              </h2>

              <p className="new-contact-description">
                Have a home, office or commercial space in mind?
                Tell us what you are looking for and our team
                will help you plan your ideal interior.
              </p>

              <div className="new-contact-details">

                {/* MAIN PHONE */}
                <a
                  href="tel:+919767462242"
                  className="contact-detail"
                >
                  <div className="contact-detail-icon">☎</div>

                  <div>
                    <span>CALL US</span>
                    <strong>+91 97674 62242</strong>
                  </div>
                </a>

                {/* EMAIL */}
                <a
                  href="mailto:info@shivaminteriors.com"
                  className="contact-detail"
                >
                  <div className="contact-detail-icon">✉</div>

                  <div>
                    <span>EMAIL US</span>
                    <strong>info@shivaminteriors.com</strong>
                  </div>
                </a>

                {/* WHATSAPP */}
                <a
                  href="https://wa.me/919767462242"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-detail"
                >
                  <div className="contact-detail-icon">💬</div>

                  <div>
                    <span>WHATSAPP</span>
                    <strong>Chat With Our Team</strong>
                  </div>
                </a>

              </div>

              {/* ALL BRANCHES */}
              <div className="branch-locations">

                <h3 className="mt-4 mb-3">
                  OUR BRANCH LOCATIONS
                </h3>

                {branches.map((branch, index) => (
                  <div
                    className="contact-detail branch-card mb-3"
                    key={branch.name}
                  >
                    <div className="contact-detail-icon">
                      📍
                    </div>

                    <div>
                      <span>BRANCH {index + 1}</span>

                      <strong>{branch.name}</strong>

                      <p className="mt-2 mb-2">
                        {branch.address}
                      </p>

                      {branch.phones.map((phone) => (
                        <p className="mb-1" key={phone}>
                          <a href={`tel:+91${phone}`}>
                            ☎ +91 {phone}
                          </a>
                        </p>
                      ))}
                    </div>
                  </div>
                ))}

              </div>

            </div>

            {/* RIGHT SIDE - FORM */}
            <div className="col-lg-7">
              <div className="new-contact-form-card">

                <div className="form-top">
                  <span>GET A FREE CONSULTATION</span>

                  <h3>Tell Us About Your Project</h3>

                  <p>
                    Fill in the details below and send your
                    enquiry directly to our WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>

                  {/* NAME + PHONE */}
                  <div className="row">

                    <div className="col-md-6">
                      <div className="new-form-group">
                        <label htmlFor="name">
                          Full Name
                        </label>

                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="new-form-group">
                        <label htmlFor="phone">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter 10 digit number"
                          maxLength="10"
                        />
                      </div>
                    </div>

                  </div>

                  {/* SERVICE */}
                  <div className="new-form-group">
                    <label htmlFor="service">
                      Select Service
                    </label>

                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                    >
                      <option value="">
                        Select a service
                      </option>

                      <option value="Modular Kitchen">
                        Modular Kitchen
                      </option>

                      <option value="Living Room">
                        Living Room
                      </option>

                      <option value="Bedroom Design">
                        Bedroom Design
                      </option>

                      <option value="Wardrobe Design">
                        Wardrobe Design
                      </option>

                      <option value="Office Interior">
                        Office Interior
                      </option>

                      <option value="False Ceiling">
                        False Ceiling
                      </option>

                      <option value="Full Home Interior">
                        Full Home Interior
                      </option>
                    </select>
                  </div>

                  {/* PROJECT DETAILS */}
                  <div className="new-form-group">
                    <label htmlFor="message">
                      Project Details
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your space, requirements, area, budget, etc."
                    />
                  </div>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    className="new-whatsapp-btn"
                  >
                    <strong>💬</strong>
                    Send Enquiry on WhatsApp →
                  </button>

                  <div className="privacy-note">
                    Your information is used only to respond
                    to your enquiry. Clicking the button will
                    open WhatsApp with your enquiry details.
                  </div>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="contact-bottom-cta">
        <div className="container">
          <div className="cta-inner">

            <div>
              <span>READY TO START?</span>

              <h3>
                Let's create a beautiful space together.
              </h3>
            </div>

            <div className="cta-buttons">
              <a
                href="https://wa.me/919767462242"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Us
              </a>

              <a href="mailto:info@shivaminteriors.com">
                Email Us
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;
