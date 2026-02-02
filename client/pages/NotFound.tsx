import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import Placeholder from "./Placeholder";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Placeholder
      title="Page Not Found"
      description={`The page you're looking for doesn't exist. Let us know what you need and we'll get it built!`}
      backLink="/"
      icon={<AlertCircle className="w-16 h-16 text-destructive" />}
    />
  );
};

export default NotFound;
