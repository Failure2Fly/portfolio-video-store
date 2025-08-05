// import { useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);


// import Header from './components/header.jsx';
import VHSBox from './components/header.jsx';
// import Home from './components/home.jsx';
import About from './components/about.jsx';
import Info from './components/info.jsx';
import Portfolio from './components/portfolio.jsx';
import Contact from './components/contact.jsx';
// import Footer from './components/footer.jsx';

// const home = <Home/>;

import ActionVhs from './Images/ChatGpt_action_vhs.png';
import ComedyVhs from './Images/ChatGpt_comedy_vhs.png';
import SciFiVhs from './Images/ChatGpt_scifi_vhs.png';
// import RomanceVhs from './Images/ChatGpt_romance_vhs.png';
import AnimationVhs from './Images/ChatGpt_animation_vhs.png';
// import HorrorVhs from './Images/ChatGpt_horror_vhs.png';

// ScrollSmoother.create({
//   smooth: 1, // how long (in seconds) it takes to "catch up" to the native scroll position
//   effects: true, // looks for data-speed and data-lag attributes on elements
//   smoothTouch: 0.1, // much shorter smoothing time on touch devices (default is NO smoothing on touch devices)
// });


// gsap.timeline({
//   scrollTrigger: {
//     trigger: ".home",
//   }
//   .to(".home-section", {
//     opacity: 1,
//     duration: 1,
//     ease: "power1.inOut"
//   })
// });

function App() {

  //IDEA: Each section should be be based of a movie genre, like:
  //Home - Action - https://fonts.google.com/specimen/Bangers - https://fonts.google.com/specimen/Faster+One
  //About - Comedy - https://fonts.google.com/specimen/Comic+Neue
  //Info - Drama - https://fonts.google.com/specimen/Limelight
  //Portfolio - Sci-Fi - https://fonts.google.com/specimen/Orbitron
  //Contact - Romance - https://fonts.google.com/specimen/Great+Vibes
  //Menu - Animation - https://fonts.google.com/specimen/Mansalva - Use downloaded INSIDE OUT font
  //Footer - Horror - https://fonts.google.com/specimen/Creepster

  // Other font ideas:
  // https://fonts.google.com/specimen/Press+Start+2P
  // https://fonts.google.com/specimen/Henny+Penny
  // https://fonts.google.com/specimen/Pixelify+Sans


  // const [activeSection, setActiveSection] = useState('');
  // const [open, setOpen] = useState(false);
  
  // const openSection = (section) => {
  //   setActiveSection(section);
  //   setOpen(true);
  //   const sectionElement = document.querySelector(`.${section}`);
  //   sectionElement.classList.add('clicked');
  //   sectionElement.scrollIntoView({ behavior: 'smooth' });
  // };
  // const closeSection = () => {
  //   setOpen(false);
  //   const sections = document.querySelectorAll('.clicked');
  //   sections.forEach(section => {
  //     section.classList.remove('clicked');
  //   });
  // };


  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        {/* <Header openSection={openSection} activeSection={activeSection} /> */}
        <div className="store-shelves">
          <div className="portfolio-title">Devins VHS Collection</div>
          <div className="subtitle">Policy is to only rent one video at a time.</div>
          <div className="shelf">
            <VHSBox frontImage={ActionVhs} backContent={<About />} title="About"/>
            <VHSBox frontImage={ComedyVhs} backContent={<Info />} title="Info"/>
            <VHSBox frontImage={AnimationVhs} backContent={<Portfolio />} title="Portfolio"/>
            <VHSBox frontImage={SciFiVhs} backContent={<Contact />} title="Contact"/>
            {/* <VHSBox frontImage={RomanceVhs} backContent={<Contact />} title="Contact"/>
            <VHSBox frontImage={HorrorVhs} backContent={<Footer />} title="Footer"/> */}
          </div>  
        </div>
        {/* <Home open={open} closeSection={closeSection} />
        <About open={open} closeSection={closeSection} />
        <Info open={open} closeSection={closeSection} />
        <Portfolio open={open} closeSection={closeSection} />
        <Contact open={open} closeSection={closeSection} />
        <Footer open={open} closeSection={closeSection} /> */}
      </div>
    </div>
  )
}

export default App
