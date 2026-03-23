import "./Projects.css"
import project1 from "../../assets/project1.jpeg"
import project2 from "../../assets/project2.jpeg"
import project3 from "../../assets/project3.jpeg"
import project4 from "../../assets/project4.jpeg"

function Projects(){

  const projects = [

    {
      title:"Crash Dynamic Dashboard",
      image:project1,
      tech:"MS Excel | Pivot Chart | Pivot Tables | Slicer | Buttons",
      github:"https://github.com/utsavkumar15/Crash-Dynamic-Dashboard-",
      live:"https://www.linkedin.com/feed/update/urn:li:activity:7316851919509938176/?updateEntityUrn=urn%3Ali%3Afs_updateV2%3A%28urn%3Ali%3Aactivity%3A7316851919509938176%2CFEED_DETAIL%2CEMPTY%2CDEFAULT%2Cfalse%29&originTrackingId=KSnv7RuYSvexyJ9VaVryyw%3D%3D&skipRedirect=true"
    },

    {
      title:"Student Digital Dependency",
      image:project3,
      tech:"Power BI | EDA | Radar Chart | Decomposition Tree | Slicer",
      github:"https://github.com/utsavkumar15/Student-Digital-Dependency",
      live:"https://studentdigitaldependencyimpact.netlify.app/"
    },

    {
      title:"Missing Person Identifier",
      image:project2,
      tech:"C++ | HTML | CSS",
      github:"https://github.com/utsavkumar15/MIssing-Person-Indentifier-System",
      live:"https://missingpersonidentifier.netlify.app/"
    },

    {
      title:"Electric Vehicle Population",
      image:project4,
      tech:"EDA | NumPy | Pandas | Matplotlib | Seaborn",
      github:"https://github.com/utsavkumar15/python-project-",
      live:"https://www.linkedin.com/posts/utsavkumar15_python-datascience-electricvehicles-activity-7317567509182730241-zDwn?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAE2pNz8BV4Ww9asZPlf3yy9EOPxG2cpp9kE"
    }

  ]

  return(

    <section id="projects" className="projects">

      <h2 className="section-title">
        My <span className="blue">Projects</span>
      </h2>

      <div className="projects-grid">

        {projects.map((project,index)=>{

          return(

            <div className="project-card" key={index}>

              <img
                src={project.image}
                alt={project.title}
                className="project-img"
              />

              <div className="project-content">

                <h3>{project.title}</h3>

                <p className="tech">{project.tech}</p>

                <div className="project-buttons">

                  <a href={project.github} target="_blank">
                    Github
                  </a>

                  <a href={project.live} target="_blank">
                    Live Demo
                  </a>

                </div>

              </div>

            </div>

          )

        })}

      </div>

    </section>

  )

}

export default Projects