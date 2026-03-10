import TopBar from "./top_bar";
import Branding from "./branding";
import Navigation from "./navigation";
import MobileNav from "./mobile_nav";

export default async function MainHeader() {
  return (
    <header className="w-full">
      <TopBar />

      <div className="relative bg-white border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          <Branding />
          <Navigation />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
