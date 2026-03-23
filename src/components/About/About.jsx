import "./About.css";
import profile from "../../assets/utsav.jpeg";
import cv from '../../assets/cv/CV.pdf'
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { ReactTyped } from "react-typed";

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        
        <div className="about-left">
          <p className="intro">Hello, I'm</p>

          <h1 className="name">
            Utsav <span className="blue">Kumar</span>
          </h1>

          <h2 className="role">
            <ReactTyped
              strings={[
                "Data Science Enthusiast",
                "Data Analyst",
                "Machine Learning Learner",
                "Problem Solver",
              ]}
              typeSpeed={60}
              backSpeed={40}
              backDelay={1500}
              loop
            />
          </h2>

          <p className="about-text">
            I am passionate about transforming data into meaningful insights.
            I enjoy working with data, analyzing patterns, and building models
            that help solve real-world problems. With skills in Python, SQL,
            and data visualization, I focus on extracting value from data and
            presenting it in a clear and impactful way.
          </p>

          <div className="about-buttons">
            <a
              href={cv}
              className="resume-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume
            </a>
          </div>

          <div className="social-iconss">
            <a href="https://github.com/yourusername" target="_blank">
              <FaGithub />
            </a>

            <a href="https://linkedin.com/in/yourusername" target="_blank">
              <FaLinkedin />
            </a>

            <a href="mailto:yourmail@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="about-right">
          <img src={profile} alt="profile" className="profile-img" />
        </div>
      </div>
    </section>
  );
}

export default About;