import Footer from "../Shared/Footer";
import Header from "../Shared/Header";

const MainLayout = () => {
  return (
    <div className="border-2 border-black min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <h3>This is Middle Section Brother!</h3>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
