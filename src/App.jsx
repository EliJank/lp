import "bootstrap/dist/css/bootstrap.min.css";
import jsonData from "./data/data.json";
import { useEffect, useState } from "react";
import Navigation from "./assets/pages/navigation/Navigation";
import Header from "./assets/pages/navigation/header/Header";
import Features from "./assets/pages/features/Features";
import About from "./assets/pages/about/About";
import Services from "./assets/pages/services/Services";
import Gallery from "./assets/pages/gallery/Gallery";
import Feedback from "./assets/pages/feedback/Feedback";
import Team from "./assets/pages/team/Team";
import Footer from "./assets/pages/footer/Footer";
import Contacts from "./assets/pages/contacts/Contacts";

function App() {
  const [landingPageData, setLandingPageData] = useState(null);

  useEffect(() => {
    setLandingPageData(jsonData);
  }, []);

  return (
    <>
      {landingPageData && (
        <>
          <Navigation
            title={landingPageData.navigation.title}
            navItems={landingPageData.navigation.navigationItems}
          />
          <Header
            title={landingPageData.header.title}
            subtitle={landingPageData.header.subtitle}
            buttonText={landingPageData.header.buttonText}
          />
          <Features
            title={landingPageData.features.title}
            featuresItems={landingPageData.features.featuresItems}
          />
          <About
            title={landingPageData.about.title}
            description={landingPageData.about.description}
            sTitle={landingPageData.about.whyUsTitle}
            sItems={landingPageData.about.whyUsItems}
          />
          <Services
            title={landingPageData.services.title}
            serviceItems={landingPageData.services.serviceItems}
            description={landingPageData.services.description}
          />
          <Gallery
            title={landingPageData.gallery.title}
            images={landingPageData.gallery.images}
            description={landingPageData.gallery.description}
          />
          <Feedback
            title={landingPageData.feedback.title}
            feedbacks={landingPageData.feedback.feedbacks}
          />
          <Team
            title={landingPageData.team.title}
            description={landingPageData.team.description}
            members={landingPageData.team.members}
          />
          <Contacts
            title={landingPageData.contacts.title}
            description={landingPageData.contacts.description}
            contactInfo={landingPageData.contacts.contactInfo}
            socialIcons={landingPageData.contacts.socialIcons}
          />

          <Footer title={landingPageData.footer.title} />
        </>
      )}
    </>
  );
}

export default App;
