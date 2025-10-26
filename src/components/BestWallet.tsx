import React from "react";
import { Button } from "@/components/ui/button";

const BestWallet: React.FC = () => {
  return (
    <section className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-[#071019] to-[#0f1720] p-6 md:p-12 mb-12 border-4 border-yellow-400">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-6">
        {/* Left text content */}
        <div className="flex-1 text-left z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold italic tracking-wide text-yellow-400 mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            EARN FREE BITCOIN <span className="ml-2 text-white">WITH BTC BULL TOKEN!</span>
          </h2>
          <p className="text-white/90 mb-6 max-w-xl leading-relaxed">
            The BTC Bull community has a mega bullish opportunity to earn free Bitcoin! Simply hold your $BTCBULL tokens in Best Wallet to receive direct BTC airdrops! You can download Best Wallet today or import your existing wallet.
          </p>
          <div className="flex items-center gap-4">
            <Button className="rounded-full bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all px-6 py-2">Find Out More</Button>
            <div className="ml-2">
              <h3 className="text-xl font-bold text-white/90 mb-2">WHY <span className="text-[#5eead4]">BEST WALLET?</span></h3>
              <p className="text-white/80 max-w-md">To reward the BTC Bull community in BTC, we needed a wallet partner with advanced capabilities. Best Wallet is a multichain crypto wallet which is integrated with our Community Sale, allowing us to airdrop BTC to all crypto presale buyers' multichain wallets via the Best Wallet mobile app. Download it today to receive free Bitcoin airdrops!</p>
            </div>
          </div>
        </div>

        {/* Right image */}
        <div className="flex-1 flex items-center justify-end relative">
          <div className="relative w-[320px] md:w-[480px] rounded-[32px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <img src="https://btcbulltoken.com/assets/images/webp/bullish-mobile-graphic.webp" alt="BTC Bull" className="w-full h-full object-cover" />
            {/* coin badge */}
            <div className="absolute -bottom-4 -left-4 bg-yellow-400 text-black rounded-full p-3 shadow-lg border-2 border-white">
              ₿
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestWallet;
