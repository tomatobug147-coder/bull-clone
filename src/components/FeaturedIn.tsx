
const FeaturedIn = () => {
  return (
    <section
      className="relative py-12 bg-black text-white overflow-hidden"
      style={{ minHeight: 180 }}
    >
      {/* Barbed wire background */}
      <img
        src="https://btcbulltoken.com/assets/images/webp/line.webp"
        alt="barbed wire"
        className="absolute top-0 left-0 w-full h-full object-cover opacity-80 pointer-events-none select-none"
        style={{ zIndex: 0 }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        {/* Centered Featured In label with burst effect */}
        <div className="flex items-center justify-center mb-8">
          <span className="relative inline-block px-8 py-2 text-3xl font-extrabold text-black bg-yellow-400 rounded shadow-lg border-4 border-black tracking-wide burst-effect">
            FEATURED
            <span className="block text-white text-xl font-bold bg-black px-2 py-1 rounded mt-1">IN</span>
          </span>
        </div>
        {/* Logos row */}
        <div className="flex flex-row justify-center items-center gap-16">
          <div className="flex flex-col items-center">
            <img src="	https://btcbulltoken.com/assets/images/featured/cryptonews-new.svg" alt="cryptonews" className="h-12 mb-2" />
            <span className="text-yellow-400 font-bold text-lg">cryptonews</span>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://btcbulltoken.com/assets/images/featured/newsbtc-new.svg" alt="NEWS BTC" className="h-12 mb-2" />
            <span className="text-yellow-400 font-bold text-lg">NEWS BTC</span>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://btcbulltoken.com/assets/images/featured/coinpedia-new.svg" className="h-12 mb-2" />
            <span className="text-yellow-400 font-bold text-lg">CoinPedia</span>
          </div>
          <div className="flex flex-col items-center">
            <img src="https://btcbulltoken.com/assets/images/featured/cryptopolitan-new.svg" alt="Cryptopolitan" className="h-12 mb-2" />
            <span className="text-yellow-400 font-bold text-lg">Cryptopolitan</span>
          </div>
        </div>
      </div>
      {/* Burst effect CSS */}
      <style>{`
        .burst-effect {
          position: relative;
        }
        .burst-effect:before {
          content: '';
          position: absolute;
          left: 50%;
          top: 50%;
          width: 120%;
          height: 120%;
          background: radial-gradient(circle, #ffe600 60%, transparent 70%);
          transform: translate(-50%, -50%);
          z-index: -1;
          filter: blur(2px);
        }
      `}</style>
    </section>
  );
};

export default FeaturedIn;
