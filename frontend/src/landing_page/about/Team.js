import React from "react";

function Team() {
  return (
    <div className="container">
      {/* Developer Section */}
      <div
        className="row p-5 mt-5 border-top text-muted text-center"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-12">
          <h2 className="mb-3 fw-bold text-dark">Made With ❤️ By</h2>

          <img
            src="media/images/Photo_Amanullah.jpeg"
            alt="Developer"
            style={{
              borderRadius: "50%",
              width: "180px",
              height: "180px",
              objectFit: "cover",
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
            }}
          />

          <h4 className="mt-4 text-dark mb-1">Mohammad Amanullah</h4>
          <h6 className="text-secondary mb-3">
            Full-Stack Developer (MERN) | Competitive Programmer
          </h6>

          <p className="mt-3 px-5">
            I’m passionate about building <strong>scalable fintech platforms</strong> and
            crafting <strong>data-driven solutions</strong> that simplify trading and
            automation. My focus is on delivering clean, high-performance
            technology with real-world impact.
          </p>

          <p className="mt-4">
            Connect with me on{" "}
            <a
              href="https://github.com/amanullahayaz"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "#007bff" }}
            >
              GitHub
            </a>{" "}
            /{" "}
            <a
              href="https://www.linkedin.com/in/mohammad-amanullah-85b4a7284/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "#007bff" }}
            >
              LinkedIn
            </a>{" "}
            /{" "}
            <a
              href="#"
              style={{ textDecoration: "none", color: "#007bff" }}
            >
              Portfolio
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
