import "./Education.css";

function Education() {
  const education = [
    {
      year: "2023 - 2027",
      title: "B.Tech Computer Science",
      place: "Lovely Professional University",
    },

    {
      year: "2022 - 2023",
      title: "12th (Science)",
      place: "Guru Gobind Singh Public School",
    },

    {
      year: "2020 - 2021",
      title: "10th",
      place: "Guru Gobind Singh Public School",
    },
  ];

  return (
    <section id="education" className="education">
      <h2 className="section-title">
        My <span className="blue">Education</span>
      </h2>

      <div className="timeline">
        {education.map((item, index) => {
          return (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>

              <div className="timeline-content">
                <h3>{item.year}</h3>

                <h4>{item.title}</h4>

                <p>{item.place}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Education;
