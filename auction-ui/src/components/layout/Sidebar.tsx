const Sidebar = () => {
  return (
    <div className="w-64 bg-[#020617] border-r border-gray-800 p-4 text-white">
      <ul className="space-y-4">
        <li className="font-semibold cursor-pointer rounded-lg px-3 py-2 bg-white/5 text-white">
          Dashboard
        </li>
        <li className="cursor-pointer rounded-lg px-3 py-2 text-gray-300 hover:bg-white/5 hover:text-white transition">
          Auction Room
        </li>
        <li className="cursor-pointer rounded-lg px-3 py-2 text-gray-300 hover:bg-white/5 hover:text-white transition">
          Teams
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
