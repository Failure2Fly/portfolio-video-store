import '../css/info.css';

const Info = ({ closeSection }) => {
  return (
    <div id="info" className="info-section close">
      <button className="close-button" onClick={() => closeSection()}>Close</button>
      <h1>Info Page</h1>
    </div>
  );
}

export default Info;
