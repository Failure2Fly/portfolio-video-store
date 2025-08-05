import '../css/about.css';

const About = ({ closeSection }) => {
  return (
    <div id="about" className="about-section">
      <button className="close-button" onClick={() => closeSection()}>Close</button>
      <h1>About</h1>
    </div>
  );
}

export default About;
