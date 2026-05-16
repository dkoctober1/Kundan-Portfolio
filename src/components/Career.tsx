import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Director</h4>
                <h5>Mycrux Private Limited</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Leading business and technical operations at Mycrux (mycrux.in, cruxy.mycrux.in, business.mycrux.in).
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>K L University</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Currently pursuing Bachelor of Technology in Computer Science. Achieved a CGPA of 9.14/10.0.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intermediate (MPC)</h4>
                <h5>Sri Chaitanya Junior College</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Completed intermediate education in Mathematics, Physics, and Chemistry with 79%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Certifications</h4>
                <h5>Professional Designations</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              • Red Hat Certified Enterprise Application Developer <br />
              • Juniper Networks Certified Associate <br />
              • Certified Ethical Hacker (Ec-Council) <br />
              • Fintech Professional Certificate
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
