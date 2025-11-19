import React from "react";

export default function Header() {
  return (
    <header className="header py-3 shadow-sm bg-white position-fixed top-0 w-100">
      <div className="container d-flex justify-content-between align-items-center">
        <h1 className="logo m-0 fw-bold gradient-text">
  Vetrivel G
</h1>


        <nav className="d-flex gap-4">
          <a href="#about" className="text-decoration-none fw-bold fs-5 ">About</a>
          <a href="#skills" className="text-decoration-none fw-bold fs-5">Skills</a>
          <a href="#projects" className="text-decoration-none fw-bold fs-5">Projects</a>
          <a href="#contact" className="text-decoration-none fw-bold fs-5">Contact</a>
        </nav>
      </div>
    </header>
  );
}
