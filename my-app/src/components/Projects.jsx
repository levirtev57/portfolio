import React, { useState } from "react";

const projects = [
  {
    title: "Product Inventory Manager",
    desc: `A complete inventory management system with full CRUD operations. 
Includes secure authentication, category-wise product filtering, 
real-time search, protected routes, dynamic UI updates, toast messages, 
and role-based admin access. Perfect for small business inventory handling.`,
    tech: "React, Node.js, Express, MongoDB, Axios, Tailwind",
  },
  {
    title: "User Authentication System",
    desc: `A full authentication flow with Register, Login, OTP verification, 
Forgot Password, and Reset Password. Includes JWT-based login, 
hashed passwords with bcrypt, email OTP sending, validation checks, 
and secure protected API routes.`,
    tech: "React, Node.js, Express, MongoDB, JWT, Nodemailer",
  },
  {
    title: "Portfolio Website",
    desc: `An interactive personal portfolio featuring animations using AOS 
and Framer Motion. Fully responsive UI, project sections, 
about page, smooth scroll navigation, contact form, image assets, 
and modern gradient UI styling.`,
    tech: "React, Vite, CSS, AOS, Framer Motion",
  },
  {
    title: "Task Management App",
    desc: `A clean and simple task manager with Create, Edit, Update, Delete. 
Includes status filters (Completed / Pending), search, priority tags, 
drag-and-drop task sorting, and Local Storage auto-save support.`,
    tech: "React, Tailwind",
  },
  {
    title: "Weather Forecast App",
    desc: `A weather application that fetches real-time data from the OpenWeather API. 
Shows temperature, humidity, wind speed, city search, auto-location detect, 
error handling, and themed UI based on weather conditions.`,
    tech: "React, OpenWeather API, CSS",
  },
  {
    title: "E-Commerce UI Clone",
    desc: `A front-end clone of an e-commerce store featuring product grid layout, 
category filtering, cart UI design, responsive components, product details page, 
and search functionality for learning modern UI techniques.`,
    tech: "React, CSS, Bootstrap",
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-5"
      style={{
        minHeight: "100vh",
        paddingTop: "120px",
        background: "linear-gradient(to right, #5a1af0f3, #76d7fdff)",
      }}
    >
      <div className="container pt-5">
        <h3
          className="text-center fw-bold mb-4 text-white"
          data-aos="zoom-in"
          data-aos-duration="900"
        >
          Projects
        </h3>

        <div className="row g-4">
          {projects.map((p, i) => (
            <div
              className="col-md-6 col-lg-4"
              key={p.title}
              data-aos="fade-up"
              data-aos-delay={i * 150}
              data-aos-duration="900"
            >
              <div
                className="card shadow-sm h-100 border-0"
                style={{
                  background: "rgba(0, 0, 0, 0.65)",
                  color: "white",
                  backdropFilter: "blur(5px)",
                }}
              >
                <div className="card-body text-white">
                  <h5 className="card-title fw-bold text-white">{p.title}</h5>
                  <p className="card-text text-light">
                    {p.desc.slice(0, 60)}...
                  </p>
                  <p className="small mt-3 fs-6 text-light">
                    <strong>Tech:</strong> {p.tech}
                  </p>
                </div>

                <div className="card-footer bg-transparent border-0 mb-3">
                  <button
                    className="btn btn-sm btn-light fw-bold fs-6 w-100 p-2"
                    data-bs-toggle="modal"
                    data-bs-target="#projectModal"
                    onClick={() => setSelectedProject(p)}
                  >
                    View Project
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <div
          className="modal fade"
          id="projectModal"
          tabIndex="-1"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-3">
              {selectedProject && (
                <>
                  <div className="modal-header">
                    <h5 className="modal-title fw-bold">
                      {selectedProject.title}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                    ></button>
                  </div>

                  <div className="modal-body text-dark">
                    <p>{selectedProject.desc}</p>
                    <p>
                      <strong>Tech Used:</strong> <br />
                      {selectedProject.tech}
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
