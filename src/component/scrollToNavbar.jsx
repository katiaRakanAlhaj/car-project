// import React, { useEffect } from 'react';
// import { useLocation } from 'react-router-dom';

// const ScrollToContact = () => {
//   const location = useLocation();

//   useEffect(() => {
//     if (location.pathname === '/' && location.state?.scrollToContact) {
//         window.scrollTo(0, 1000); 
//       setTimeout(() => {
//         const contactElement = document.getElementById("contact");
//         if (contactElement) {
//           contactElement.scrollIntoView({ behavior: "smooth" });
//         }
//       }, 1000); // Small delay to ensure the component has rendered
//     }
//   }, [location]);

//   return null; // This component doesn't render anything
// };

// export default ScrollToContact;