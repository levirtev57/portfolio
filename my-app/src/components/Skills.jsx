import React from "react";

export default function Skills() {
  const frontend = [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "React",
    "Redux Toolkit",
    "React Router",
    "Axios",
    "TypeScript (Intermediate)",
    "Tailwind CSS",
    "Bootstrap",
  ];

  const backend = ["Node.js", "Express.js", "REST APIs", "JWT Authentication"];

  const db = ["MongoDB", "Mongoose"];

  const tools = ["Git", "GitHub", "Vite", "NPM", "Postman", "VS Code"];

  const cardStyle = {
    background: "rgba(255,255,255,0.18)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "25px",
    transition: "0.4s ease",
    border: "1px solid rgba(255,255,255,0.35)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
  };

  const hoverStyle = {
    transform: "translateY(-10px)",
    boxShadow: "0px 15px 35px rgba(0,0,0,0.35)",
  };

  return (
    <section
      id="skills"
      className="py-5"
      style={{
        minHeight: "100vh",
        paddingTop: "80px",
        background: "linear-gradient(to right, #4200ff, #76d7fd)",
      }}
    >
      <div className="container pt-5">
        {/* Title */}
        <h3
          className="text-center fw-bold mb-4 text-white"
          data-aos="fade-up"
          style={{
            fontSize: "2.4rem",
            letterSpacing: "1px",
          }}
        >
          Technical Skills
          <div
            style={{
              width: "80px",
              height: "4px",
              background: "#fff",
              margin: "10px auto 0",
              borderRadius: "5px",
            }}
          ></div>
        </h3>

        <div className="row g-4 mt-4">
          {[ 
            { title: "Frontend", skills: frontend },
            { title: "Backend", skills: backend },
            { title: "Database", skills: db },
            { title: "Tools", skills: tools },
          ].map((group, index) => (
            <div
              className="col-md-6 col-lg-3"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <div
                className="skill-card h-100"
                style={cardStyle}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, hoverStyle)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
              >
                <h5 className="fw-bold mb-3 text-white">{group.title}</h5>

                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="badge text-white me-2 mb-2 fs-6"
                    style={{
                      padding: "8px 12px",
                      background: "linear-gradient(135deg, #d240f7ff, #7f0883ff)",
                      borderRadius: "10px",
                      fontWeight: "500",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
