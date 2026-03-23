import "./Contact.css";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaInstagram,
  FaLinkedin,
  FaFacebook,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h1 className="contact-title">Contact <span className="blue">Me</span></h1>

      <p className="contact-subtext">
        Feel free to reach out if you'd like to collaborate, have any questions,
        or just want to connect. I'm always open to discussing new projects,
        creative ideas, or opportunities to grow together.
      </p>

      <div className="contact-wrapper">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <div className="contact-box">
            <h4>Email:</h4>
            <p>utsavkr47@gmail.com</p>
          </div>

          <div className="contact-box">
            <h4>Phone:</h4>
            <p>+91 8294803059</p>
          </div>

          <div className="contact-box">
            <h4>Address:</h4>
            <p>
              Chas Bokaro <br />
              Jharkhand, India
            </p>
          </div>

          <div className="contact-box">
            <h4>Follow me on:</h4>
            <div className="social-icons">
              <a href=""><FaInstagram /></a>
              <a href=""><FaLinkedin /></a>
              <a href="">
              <FaGithub />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">
          <form>
            <label>Your Name</label>
            <input type="text" placeholder="Enter your name" />

            <label>Your Email</label>
            <input type="email" placeholder="Enter your email" />

            <label>Message</label>
            <textarea placeholder="Write something...." rows="5"></textarea>

            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;