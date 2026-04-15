import Navbar from "./Navbar";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen flex flex-col bg-[#0f172a] text-white">
      <Navbar />

      <div className="flex flex-1 min-h-0 bg-[#0f172a]">
        <main className="flex-1 bg-[#0f172a] text-white overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
