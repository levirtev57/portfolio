import React, { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/send-mail", {
        name,
        email,
        message,
      });

      if (res.data.success) {
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");

        setTimeout(() => setSent(false), 3000);
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <section
      id="contact"
      className="py-5"
      style={{
        minHeight: "100vh",
        paddingTop: "80px",
        background: "linear-gradient(to right, #5a1af0, #76d7fd)",
      }}
    >
      <div className="container col-lg-6 col-md-8 col-12">
        {/* Title */}
        <h3
          className="text-center fw-bold text-white pt-4"
          data-aos="fade-up"
          style={{ fontSize: "2rem", letterSpacing: "1px" }}
        >
          Contact Me
          <div
            style={{
              width: "70px",
              height: "4px",
              background: "white",
              margin: "10px auto",
              borderRadius: "5px",
            }}
          ></div>
        </h3>

        {/* Visible solid white form */}
        <form
          onSubmit={handleSubmit}
          className="p-4 mt-4"
          data-aos="fade-up"
          style={{
            background: "white",
            borderRadius: "15px",
            boxShadow: "0px 8px 25px rgba(0,0,0,0.2)",
          }}
        >
          {/* Name */}
          <div className="mb-3">
            <label className="form-label fw-bold">Your Name</label>
            <input
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              style={{ padding: "12px", borderRadius: "10px" }}
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-bold">Your Email</label>
            <input
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              type="email"
              required
              style={{ padding: "12px", borderRadius: "10px" }}
            />
          </div>

          {/* Message */}
          <div className="mb-3">
            <label className="form-label fw-bold">Message</label>
            <textarea
              className="form-control"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              required
              style={{ padding: "12px", borderRadius: "10px" }}
            ></textarea>
          </div>

          {/* Button */}
          <button
            className="btn w-100 fw-bold py-2"
            type="submit"
            style={{
              background: "linear-gradient(135deg, #6e00ff, #9c4dff)",
              border: "none",
              borderRadius: "10px",
              color: "white",
              fontSize: "1.1rem",
            }}
          >
            Send Message
          </button>

          {sent && (
            <p className="text-success mt-3 text-center fw-semibold">
              ✔ Message sent successfully!
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
