import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{ minHeight: "100vh", paddingTop: "80px" ,
  background: "linear-gradient(to right, #5a1af0f3, #76d7fdff)" 
}}
    >
      <h1 className="fw-bold display-4 mb-3">Hi, I'm VETRIVEL.G 👋</h1>

      <h3 className="text-white fw-bold mb-4">
        Full Stack Developer (MERN Stack)
      </h3>

      <p className="text-white mb-4" style={{ maxWidth: "600px" }}>
        Passionate about building beautiful UI, scalable backend systems, and
        problem-solving through clean code.
      </p>

      <div className="d-flex justify-content-center gap-3">
        <a href="#projects" className="btn btn-primary px-4 py-2 fw-bold">
          View Projects
        </a>

        <a
          href="/resume.pdf"
          download="Weivusan_V_Resume.pdf"
          className="btn btn-outline-primary px-4 py-2 fw-bold btn-dark"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}
