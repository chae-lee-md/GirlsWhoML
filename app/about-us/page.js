import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import './aboutUs.css';


export default function AboutUs() {

const people = [
    { name: "Christine", linkedin: "#", image: "/images/about/contributors/Christine.jpeg" },
    { name: "Natasha Mwaba", linkedin: "https://www.linkedin.com/in/natasha-mwaba", image: "/images/about/contributors/NatashaMwaba.jpg" },
    { name: "Yasaswini Chebolu", linkedin: "https://www.linkedin.com/in/yasaswini-chebolu-602a68330/", image: "/images/about/contributors/YasaswiniChebolu.jpg" },
    { name: "Smita Bhoine", linkedin: "https://www.linkedin.com/in/smita-bhoine/", image: "/images/about/contributors/SmitaBhoine.jpg" },
    { name: "Ashmita Luthra", linkedin: "https://www.linkedin.com/in/ashmita-luthra-01b91b203/", image: "/images/about/contributors/AshmitaLuthra.jpeg" },
    { name: "Kashish Jain", linkedin: "https://www.linkedin.com/in/kashish-jain-0b4320287", image: "/images/about/contributors/KashishJain.jpg" },
    { name: "Ava Abdullah", linkedin: "https://www.linkedin.com/in/ava21", image: "/images/about/contributors/AvaAbdullah.jpeg" },
    { name: "Ritika Chaturvedi", linkedin: "https://www.linkedin.com/in/ritikaslaptop/", image: "/images/about/contributors/RitikaChaturvedi.png" },
    { name: "Raheemah Azeez", linkedin: "hhttps://www.linkedin.com/in/raheemahazeez/", image: "/images/about/contributors/RaheemahAzeez.png" },
    { name: "Doreen Mwape", linkedin: "https://www.linkedin.com/in/doreen-mwape", image: "/images/about/contributors/DoreenMwape.png" },
    { name: "Kimberly Toro", linkedin: "https://www.linkedin.com/in/kimberly-t-125636225/", image: "/images/about/contributors/KimberlyToro.jpg" },
    { name: "Vaishnavi Choudha", linkedin: "https://www.linkedin.com/in/vaishnavi-choudha-7973572b9?", image: "/images/about/contributors/VaishnaviChoudha.png" },
    { name: "Sharon Kangwa", linkedin: "https://www.linkedin.com/in/sharon-kangwa-805945175/", image: "/images/about/contributors/SharonKangwa.png" },
    { name: "Athulya Kairali", linkedin: "https://www.linkedin.com/in/athulya-kairali/", image: "/images/about/contributors/AthulyaKairali.jpg" },
    { name: "Dadi Lavanya Likithasri", linkedin: "https://www.linkedin.com/in/dadi-lavanya-794406295/", image: "/images/about/contributors/DadiLavanyaLikithasri.jpg" },
    { name: "Anyone else", linkedin: "#", image: "/images/about/contributors/" },
    { name: "Anyone else", linkedin: "#", image: "/images/about/contributors/" },
  ];
  
  return (
    <div className="about-page">
      <Header />

      {/* Content */}
      <main className="about-main">
        
        {/* Top Section */}
        <section className="about-top-section">
          <div className="about-container">
            
            {/* Title */}
            <h1 className="about-title">
              About us
            </h1>

            {/* Description */}
            <p className="about-description">
              Harangè is collective that is born out of the necessity to capture women's ambitions, dreams and aspirations of their AI-mediated futures. 
              Led by GirlsWhoML and supported by Women AI Collective and Oeuvre, it took shape as an interactive installation at the Mozilla Festival 2025 
              and has since taken a life of its own. Harangè — as the Korean word means to fly skyward — makes space for people to reflect, reframe and 
              reimagine our collective digital futures.
            </p>

            {/* Logos with X separators */}
            <div className="about-logos">
              
              {/* Harangè Logo */}
              <div className="logo-item">
                <img src="/images/about/logo1.png" alt="GirlsWhoML logo"/>
              </div>

              {/* X Separator */}
              <div className="logo-separator">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="8" y1="8" x2="32" y2="32" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="32" y1="8" x2="8" y2="32" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* Oeuvre Logo */}
              <div className="logo-item">
                <img src="/images/about/logo2.png" alt="Oeuvre logo" />
              </div>

              {/* X Separator */}
              <div className="logo-separator">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="8" y1="8" x2="32" y2="32" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="32" y1="8" x2="8" y2="32" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              {/* GirlsWhoML Logo */}
              <div className="logo-item">
                <img src="/images/about/logo3.jpeg" alt="GirlsWhoML logo" />
              </div>
            </div>
          </div>
        </section>
</main>
        {/* Bottom Section (Quote) */}
         
        <section className="about-quote-section">
          {/* Quote */}
          <p className="about-quote">
            "If we don't get women and people of colour at the table – real technologists doing the real work – we will bias systems. Trying to reverse that a 
            decade or two from now will be so much more difficult, if not close to impossible."
          </p>

          {/* Attribution */}
          <p className="about-attribution">
            Melinda Gates, Co-chair Bill & Melinda Gates Foundation
          </p>
        </section>
         


         <section className="about-bottom-section">
          <div className="about-container">
            
            {/* Title */}
            <h1 className="about-title">
              Contributors
            </h1>

            {/* Description */}
            <p className="about-description">
              Over 500 women representing 250+ countries united with a shared mission: to shape an AI future that reflects every one of our voices.
              </p>

              <div className="people-grid">
        {people.map((person, index) => (
          <div key={index} className="person-card">
          <img src={person.image} alt={person.name} className="person-image" />
          <h3 className="person-name">{person.name}</h3>

          <a 
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="linkedin-icon-button"
          >
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <path d="M29.631 0H2.3625C1.0562 0 0 1.0313 0 2.3063V29.6875C0 30.9625 1.0562 32 2.3625 32H29.631C30.938 32 32 30.9625 32 29.6938V2.3063C32 1.0313 30.938 0 29.631 0ZM9.494 27.2687H4.7438V11.9937H9.494V27.2687ZM7.119 9.9125C5.5938 9.9125 4.3625 8.6812 4.3625 7.1625C4.3625 5.6438 5.5938 4.4125 7.119 4.4125C8.638 4.4125 9.869 5.6438 9.869 7.1625C9.869 8.675 8.638 9.9125 7.119 9.9125ZM27.269 27.2687H22.525V19.8438C22.525 18.075 22.494 15.7937 20.056 15.7937C17.587 15.7937 17.212 17.725 17.212 19.7188V27.2687H12.475V11.9937H17.025V14.0813H17.087C17.719 12.8813 19.269 11.6125 21.575 11.6125C26.381 11.6125 27.269 14.775 27.269 18.8875V27.2687Z" fill="white"/>
            </svg>
          </a>
        </div>

        ))}
      </div> 
            </div>
        </section>
 
      {/* <h1 className="section-title">Our Team</h1> */}
      










      {/* Footer */}
      <Footer />
    </div>
  );
}