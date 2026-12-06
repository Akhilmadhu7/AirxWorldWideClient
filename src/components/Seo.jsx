import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE_URL = import.meta.env.VITE_SITE_URL;

export default function Seo({ title, description }) {
  const { pathname } = useLocation();
  const path = pathname === "/" ? "" : pathname.replace(/\/$/, "");
  const canonical = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="Rayon Worldwide" />
    </Helmet>
  );
}