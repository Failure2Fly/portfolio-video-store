import '../css/contact.css';

const Contact = ({ closeSection }) => {
  return (
    <div id="contact" className="contact-section close">
      <button className="close-button" onClick={() => closeSection()}>Close</button>
      <h1>Contact Page</h1>
    </div>
  );
}

export default Contact;
