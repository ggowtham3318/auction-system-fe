const Navbar = () => {
  return (
    <div className="bg-[#020617] border-b border-gray-800 px-6 py-3 flex justify-between items-center">
      <h1
        className="text-lg text-white"
        style={{ fontFamily: "var(--font-display)", letterSpacing: "0.1em", fontSize: "20px" }}
      >
        Auction System
      </h1>
      <span
        className="text-gray-400"
        style={{ fontFamily: "var(--font-condensed)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, fontSize: "12px" }}
      >
        Admin
      </span>
    </div>
  );
};

export default Navbar;