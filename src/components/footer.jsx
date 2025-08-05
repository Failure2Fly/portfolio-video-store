import '../css/footer.css';

const Footer = ({ closeSection }) => {
  return (
    <div id="footer" className="footer-section">
      <button className="close-button" onClick={() => closeSection()}>Close</button>
      <h1>Footer</h1>
    </div>
  );
}

export default Footer;
