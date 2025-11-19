import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">

        <h5 className="fw-bold mb-3">VETRIVEL G</h5>

        <p className="mb-2">
          MERN Stack Developer • React Developer • JavaScript Developer
        </p>

        {/* Social Icons */}
        <div className="d-flex justify-content-center gap-3 fs-4 mb-3">
          <a
            href="https://github.com/your-github"
            className="text-white"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-github"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/vetrivel-g-ab063937b"
            className="text-white"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-linkedin"></i>
          </a>

          <a href="mailto:yourgmail@gmail.com" className="text-white">
            <i className="bi bi-envelope-fill"></i>
          </a>
        </div>

        <p className="text-secondary small mb-0">
          © {new Date().getFullYear()} Vetrivel G — All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
