import "./Skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPython,
  FaDatabase,
} from "react-icons/fa";

import {
  SiCplusplus,
  SiMongodb,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
} from "react-icons/si";
import { FaChartBar } from "react-icons/fa";

function Skills() {
  const skills = [
    {
      name: "HTML",
      icon: <FaHtml5 />,
      level: 90,
      desc: "Semantic structure and SEO-friendly markup",
    },
    {
      name: "CSS",
      icon: <FaCss3Alt />,
      level: 85,
      desc: "Responsive design, flexbox, grid, animations",
    },
    {
      name: "JavaScript",
      icon: <FaJs />,
      level: 80,
      desc: "ES6+, DOM manipulation, async programming",
    },

    // 🔹 Data Science Skills
    {
      name: "Python",
      icon: <FaPython />,
      level: 85,
      desc: "Data analysis, scripting, automation",
    },
    {
      name: "Pandas",
      icon: <SiPandas />,
      level: 80,
      desc: "Data cleaning, manipulation, analysis",
    },
    {
      name: "NumPy",
      icon: <SiNumpy />,
      level: 75,
      desc: "Numerical computing and array operations",
    },
    {
      name: "Machine Learning",
      icon: <SiScikitlearn />,
      level: 70,
      desc: "Model building, regression, classification",
    },
    {
      name: "SQL",
      icon: <FaDatabase />,
      level: 75,
      desc: "Database querying, joins, optimization",
    },
    {
      name: "MongoDB",
      icon: <SiMongodb />,
      level: 70,
      desc: "NoSQL database handling and storage",
    },

    // 🔥 New Added Skills
    {
      name: "Power BI",
      icon: <FaChartBar  />,
      level: 80,
      desc: "Interactive dashboards and business insights",
    },
    {
      name: "Matplotlib",
      icon: <FaPython />,
      level: 75,
      desc: "Data visualization using plots and charts",
    },
    {
      name: "Seaborn",
      icon: <FaPython />,
      level: 75,
      desc: "Statistical data visualization",
    },
    {
      name: "Excel",
      icon: <FaDatabase />,
      level: 85,
      desc: "Data analysis, pivot tables, formulas",
    },

    {
      name: "C++",
      icon: <SiCplusplus />,
      level: 70,
      desc: "DSA, problem solving",
    },
  ];

  return (
    <section id="skills" className="skills">
      <h2 className="section-title">
        My <span className="blue">Skills</span>
      </h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-header">
              <div className="skill-icon">{skill.icon}</div>
              <div>
                <h3>{skill.name}</h3>
                <p className="skill-desc">{skill.desc}</p>
              </div>
            </div>

            <div className="skill-footer">
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>

              <span className="percentage">{skill.level}%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;