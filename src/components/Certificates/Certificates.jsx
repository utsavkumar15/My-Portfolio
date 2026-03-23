import "./Certificates.css";
import cert1 from "../../assets/certificates/pathsala.png";
import cert2 from "../../assets/certificates/cert2.jpeg";
import cert3 from "../../assets/certificates/cert3.jpeg";
import cert4 from "../../assets/certificates/cert4.jpeg";
import cert5 from "../../assets/certificates/cert5.jpeg";
import cert6 from "../../assets/certificates/cert6.jpeg";
import cert7 from "../../assets/certificates/cert7.jpeg";
import cert8 from "../../assets/certificates/cert8.jpeg";

function Certificates() {
  const certificates = [
    {
      title: "C++ Programming: OOPs and DSA",
      image: cert1,
      issuer: "Udemy",
      date: "2025",
      skills: "AI Tools, Prompt Engineering",
      credential: "https://drive.google.com/file/d/1FdKzl56eeFDN-JMjl2Ag6hVACTIMmkrV/view?usp=drive_link",
      category: "DSA",
    },
    {
      title: "Object Oriented Programming",
      image: cert2,
      issuer: "NeoColab",
      date: "2024",
      skills: "OOP Concepts, Classes, Inheritance",
      credential: "https://drive.google.com/file/d/1WWcvQaVps0V1mZcQJyaqkYgouCh-iZox/view?usp=drive_link ",
      category: "Programming",
    },
    {
      title: "Data Structures and Algorithms",
      image: cert3,
      issuer: "NeoColab",
      date: "2024",
      skills: "DSA, Problem Solving",
      credential: "https://drive.google.com/file/d/1sQwB4AzqY8pHDD59Wfls9OXCavgObrln/view?usp=drive_link",
      category: "Networking",
    },
    {
      title: "Java Programming",
      image: cert4,
      issuer: "NeoColab",
      date: "2025",
      skills: "Core Java, OOP",
      credential: "https://drive.google.com/file/d/1yacbV5t4yQ_z4gxx2enujnYRxeuctgfp/view?usp=drive_link",
      category: "AI",
    },
    {
      title: "Fundamentals of Network Communication",
      image: cert5,
      issuer: "Coursera",
      date: "2024",
      skills: "Networking Basics, TCP/IP",
      credential: "https://drive.google.com/file/d/1nXFLGTgGIrTAJWcSwb3zFT5xwrjdVYxO/view?usp=drive_link",
      category: "AI",
    },
    {
      title: "The Bits and Bytes of Computer Networking",
      image: cert6,
      issuer: "Google (Coursera)",
      date: "2024",
      skills: "Internet, Protocols",
      credential: "https://drive.google.com/file/d/1plqBty24kuXutnpDl_mQYsaYTq7qj1P5/view",
      category: "NPTEL",
    },
    {
      title: "Packet Switching Networks and Algorithms",
      image: cert8,
      issuer: "Coursera",
      date: "2024",
      skills: "Routing, Algorithms",
      credential: "https://drive.google.com/file/d/1DtjFFJmk2P1v0e0j-FjK07pYSbX0RjA6/view?usp=drive_link",
      category: "DSA",
    },
    {
      title: "Introduction to Hardware and OS",
      image: cert7,
      issuer: "Coursera",
      date: "2024",
      skills: "OS, Hardware Basics",
      credential: "https://drive.google.com/file/d/102zD5DKOn1mvFWW_Kwn7akbyuvCHVc7p/view?usp=drive_link",
      category: "Programming",
    },
  ];

  return (
    <section id="certificates" className="certificates">
      <h2 className="section-title">
        My <span className="blue">Certificates</span>
      </h2>

      <div className="cert-grid">
        {certificates.map((cert, index) => (
          <div className="cert-card" key={index}>
            
            <img
              src={cert.image}
              alt={cert.title}
              className="cert-img"
            />

            <div className="cert-overlay">
              {/* <h3>{cert.title}</h3> */}

              {/* <p className="issuer">{cert.issuer}</p> */}
              {/* <p className="date">{cert.date}</p> */}

              {/* <p className="skills">{cert.skills}</p> */}

              <span className="tag">{cert.category}</span>

              <div className="cert-buttons">
                <a href={cert.credential} target="_blank" rel="noreferrer">
                  View Certificate
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;