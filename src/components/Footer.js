
import React from "react";

function Footer() {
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

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">

          {/* COMPANY */}
          <div className="footer-column footer-company">
            <h2>
              Shivam Interior
              <br />
              Design Solution
            </h2>

            <p>
              Creating elegant, functional and personalized
              interiors that reflect your lifestyle and transform
              the way you experience your space.
            </p>

            <a
              href="https://wa.me/919767462242"
              target="_blank"
              rel="noreferrer"
              className="footer-whatsapp"
            >
              Chat on WhatsApp →
            </a>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-column">
            <h3>QUICK LINKS</h3>

            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/portfolio">Portfolio</a></li>
              <li><a href="/gallery">Gallery</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          {/* SERVICES */}
          <div className="footer-column">
            <h3>OUR SERVICES</h3>

            <ul className="footer-links">
              <li><a href="/services">Modular Kitchen</a></li>
              <li><a href="/services">Living Room</a></li>
              <li><a href="/services">Bedroom Design</a></li>
              <li><a href="/services">Wardrobe</a></li>
              <li><a href="/services">Office Interior</a></li>
              <li><a href="/services">False Ceiling</a></li>
            </ul>
          </div>

          {/* BRANCH LOCATIONS */}
          <div className="footer-column">
            <h3>OUR BRANCHES</h3>

            <div className="footer-contact">
              {branches.map((branch, index) => (
                <div key={index} className="branch-item">
                  <strong>
                    {index + 1}. {branch.name}
                  </strong>

                  <p>📍 {branch.address}</p>

                  {branch.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:+91${phone}`}
                    >
                      ☎ +91 {phone}
                    </a>
                  ))}
                </div>
              ))}

              <a href="mailto:info@shivaminteriors.com">
                ✉ info@shivaminteriors.com
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>
            © 2026 Shivam Interior Design Solution.
            All Rights Reserved.
          </p>

          <p>
            Designed with care for beautiful spaces.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
