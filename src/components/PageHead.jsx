import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * PageHead component to manage document title and optionally the favicon.
 * @param {string} title - The title of the page (without prefix)
 * @param {string} icon - Optional path to a specific favicon for this page
 */
const PageHead = ({ title, icon }) => {
  const location = useLocation();

  useEffect(() => {
    const prefix = "Alvin Portofolio - ";
    document.title = `${prefix}${title}`;

    if (icon) {
      const link = document.querySelector("link[rel~='icon']");
      if (link) {
        link.href = icon;
      }
    }
  }, [title, icon, location]);

  return null;
};

export default PageHead;
