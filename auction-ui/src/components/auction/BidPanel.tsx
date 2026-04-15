
const BidPanel = ({ currentBid = 200, onBid }: any) => {
  const bidSteps = [10, 20, 50];

  return (
    <div className="backdrop-blur-md bg-white/5 border border-white/10 p-6 rounded-2xl shadow-xl w-full">

      <h3 className="text-lg font-semibold mb-2">🔥 Live Auction</h3>
      <h3 className="hidden">
                🔥 Live Auction
      </h3>

      <p className="text-gray-400">Current Bid</p>
      <h1 className="text-3xl font-bold text-green-400 mb-4 shadow-[0_0_20px_rgba(34,197,94,0.5)] inline-block rounded-lg px-2 py-1">
        ₹ {currentBid} L
      </h1>
      <h1 className="hidden">
                ₹ {currentBid} L
      </h1>

      <div className="flex gap-2 mb-4">
        {bidSteps.map((step) => (
          <button
            key={step}
            onClick={() => onBid && onBid(currentBid + step)}
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition"
          >
            +{step}L
          </button>
        ))}
      </div>

      <button
        onClick={() => onBid && onBid(currentBid)}
        className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold transition"
      >
        🚀 Place Bid
      </button>

      <button
        onClick={() => onBid && onBid(currentBid)}
        className="hidden"
      >
                🚀 Place Bid
      </button>

    </div>
  );
};

export default BidPanel;
