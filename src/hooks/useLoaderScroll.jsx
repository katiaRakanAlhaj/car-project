// import { useEffect } from "react";

// const useLoaderScroll = (isLoading) => {
//   useEffect(() => {
//     console.log(`Loading state changed: ${isLoading}`);
//     if (isLoading) {
//       window.scrollTo(0, 0); // Scroll to top
//       document.body.style.overflow = "hidden"; // Prevent scrolling
//     } else {
//       document.body.style.overflow = "visible"; // Allow scrolling
//     }
//     return () => {
//       document.body.style.overflow = "hidden"; // Cleanup on unmount
//     };
//   }, [isLoading]);
// };

// export default useLoaderScroll;
import { useEffect } from "react";

const useLoaderScroll = (isLoading) => {
  useEffect(() => {
    if (isLoading) {
      // Scroll to top immediately
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "visible";
    }

    return () => {
      document.body.style.overflow = "visible"; // Always restore scrolling on cleanup
    };
  }, [isLoading]);

  // Add this effect to handle initial load
  useEffect(() => {
    if (isLoading) {
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    }
  }, []); // Empty dependency array means this runs once on mount
};

export default useLoaderScroll;