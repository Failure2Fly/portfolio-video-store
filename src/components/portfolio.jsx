import '../css/portfolio.css';

const Portfolio = ({ closeSection }) => {
  return (
    <div id="portfolio" className="portfolio-section close">
      <button className="close-button" onClick={() => closeSection()}>Close</button>
      <h1>Portfolio Page</h1>
    </div>
  );
}

export default Portfolio;
