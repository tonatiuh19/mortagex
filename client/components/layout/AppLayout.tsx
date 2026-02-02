import React from "react";
import Footer from "./Footer";
import MortagexHeader from "./MortagexHeader";

interface AppLayoutProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showFooter?: boolean;
}

const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  showHeader = true,
  showFooter = true,
}) => {
  return (
    <div className="flex min-h-screen flex-col">
      {showHeader && <MortagexHeader />}
      <main className="flex-1">{children}</main>
      {showFooter && <Footer />}
    </div>
  );
};

export default AppLayout;
