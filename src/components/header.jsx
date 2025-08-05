import React, { useState } from 'react';
import '../css/vhsbox.css';

// import '../css/header.css';



// create a function that when you click a VHS box, it will scroll to the corresponding section
// and add a class to the section to animate it in
// const openSection = (section) => {
//   const sectionElement = document.querySelector(`.${section}`);
//   sectionElement.classList.add('clicked');
//   sectionElement.scrollIntoView({ behavior: 'smooth' });
// };

// create a function that when you click a VHS box, it will scroll to the corresponding section using useState  


const VHSBox = ({ frontImage, backContent, title }) => {
  const [flipped, setFlipped] = useState(false);

  const handleClick = () => {
    setFlipped(!flipped);
    document.body.style.overflow = flipped ? 'auto' : 'hidden';
  };

  return (
    <div className={`vhs-wrapper ${flipped ? 'flipped fullscreen' : ''}`} onClick={handleClick}>
      <div className="vhs-title">{title}</div>
      <div className={`vhs-card ${flipped ? 'flipped' : ''}`}>
        <div className="vhs-front">
          <img src={frontImage} alt="VHS Front" />
        </div>
        <div className={`vhs-back ${flipped ? 'flipped' : ''}`}>
          <div className="vhs-back-content">
            {backContent}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VHSBox;


// const header = ({ openSection }) => {

//   console.log();

//   return (
//     <header>
//       <div className="store-shelves">
//         <div className="shelf">
//           <div className="vhs-box home" onClick={() => openSection('home-section')}>
//             <h2>Home</h2>
//             <img src={ActionVhs} alt="Action VHS" />
//           </div>
//           <div className="vhs-box about" onClick={() => openSection('about-section')}>
//             <h2>About</h2>
//             <img src={ComedyVhs} alt="Sci-Fi VHS" />
//           </div>
//           <div className="vhs-box info" onClick={() => openSection('info-section')}>
//             <h2>Info</h2> 
//             <img src={AnimationVhs} alt="Animation VHS" />
//           </div>
//           <div className="vhs-box portfolio" onClick={() => openSection('portfolio-section')}>
//             <h2>Portfolio</h2>
//             <img src={SciFiVhs} alt="Sci-Fi VHS"/>
//           </div>
//           <div className="vhs-box contact" onClick={() => openSection('contact-section')}>
//             <h2>Contact</h2>
//             <img src={RomanceVhs} alt="Romance VHS"/>
//           </div>
//           <div className="vhs-box footer" onClick={() => openSection('footer-section')}>
//             <h2>Footer</h2>
//             <img src={HorrorVhs} alt="Horror VHS"/>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default header;