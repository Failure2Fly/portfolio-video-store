import '../css/home.css';

const Home = ({ closeSection }) => {
  return (
    <div id="home" className="home-section close">
      <button className="close-button" onClick={() => closeSection()}>Close</button>
      <h1>Welcome to My Portfolio</h1>
    </div>
  );
}

export default Home;
