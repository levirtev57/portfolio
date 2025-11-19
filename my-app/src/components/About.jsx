import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="py-5"
      style={{
        minHeight: "100vh",
        paddingTop: "80px",
        background: "linear-gradient(to right, #5a1af0, #76d7fd)",
      }}
    >
      <div className="container pt-5">
        {/* Title */}
        <h2
          className="text-center mb-4 fw-bold text-white"
          data-aos="fade-up"
          data-aos-duration="900"
          style={{ fontSize: "2.2rem", letterSpacing: "1px" }}
        >
          About Me
          <div
            style={{
              width: "80px",
              height: "4px",
              background: "white",
              margin: "10px auto",
              borderRadius: "5px",
            }}
          ></div>
        </h2>

        {/* Objective */}
        <div
          className="card shadow mb-4 p-4 border-0"
          style={{
            borderRadius: "15px",
            background: "white",
            color: "#333",
          }}
          data-aos="zoom-in"
          data-aos-duration="900"
        >
          <h3 className="fw-bold mb-3">Objective</h3>
          <p className="fs-5 fw-semibold text-secondary">
            Motivated and dedicated Full-Stack Developer (MERN) with strong
            skills in building responsive web applications using React, Node.js,
            Express, MongoDB, and TypeScript. Passionate about writing clean
            code, solving problems, and continuously learning modern
            technologies.
          </p>
        </div>

        {/* Education */}
        <div
          className="card shadow mb-4 p-4 border-0"
          style={{
            borderRadius: "15px",
            background: "white",
            color: "#333",
          }}
          data-aos="fade-up"
          data-aos-delay="150"
          data-aos-duration="900"
        >
          <h3 className="fw-bold mb-3">Education</h3>
          <p className="fw-bold fs-5 mb-1">B.Sc. Information Technology</p>
          <p className="fs-5 fw-semibold text-secondary mb-0">
            Mannar Thirumalai Naicker College, Madurai <br />
            <small className="fw-bold text-muted">2022 — 2025</small>
          </p>
        </div>

        {/* Internship */}
        <div
          className="card shadow p-4 border-0"
          style={{
            borderRadius: "15px",
            background: "white",
            color: "#333",
          }}
          data-aos="fade-up"
          data-aos-delay="300"
          data-aos-duration="900"
        >
          <h3 className="fw-bold mb-3">Internship</h3>
          <p className="fs-5 fw-semibold text-secondary">
            Full-Stack Development Internship covering React, Node.js,
            Express.js, MongoDB, Redux Toolkit, TypeScript, API development,
            Authentication, JWT, and REST APIs.
          </p>
        </div>
      </div>
    </section>
  );
}
