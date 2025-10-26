import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroBanner from "@/assets/hero-banner.jpg";
import { Info } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-primary/30 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Hero Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                <span className="text-white glow-text">BTC BULL TOKEN!</span>
                <br />
                <span className="text-secondary glow-text">BITCOIN'S BEST</span>
                <br />
                <span className="text-[#ff9900] glow-text">CRYPTO PRESALE</span>
              </h1>
              <p className="text-lg md:text-xl text-yellow-200 max-w-2xl">
                BTC Bull Token is the unstoppable force pushing Bitcoin towards $1M+! 
                Buy $BTCBULL and earn Bitcoin as BTC becomes the No.1 asset in the world!
              </p>
            </div>

            {/* Trust Badges
            <div className="flex flex-wrap gap-4 items-center">
              <div className="px-4 py-2 bg-black/50 border border-yellow-400 rounded-lg">
                <span className="text-xs font-semibold text-yellow-400">COINSULT AUDITED</span>
              </div>
              <div className="px-4 py-2 bg-black/50 border border-yellow-400 rounded-lg">
                <span className="text-xs font-semibold text-yellow-400">SOLIDPROOF</span>
              </div>
              <div className="px-4 py-2 bg-black/50 border border-yellow-400 rounded-lg">
                <span className="text-xs font-semibold text-yellow-400">DEXTOOLS</span>
              </div>
            </div> */}

            {/* Hero Image for Mobile */}
            <div className="lg:hidden rounded-2xl overflow-hidden">
              <img 
                src={heroBanner} 
                alt="BTC Bull Token Hero" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right Side - Presale Widget (Updated for Screenshot) */}
          <div className="lg:block">
            <div className="bg-black border-4 border-yellow-400 rounded-xl shadow-lg p-6 flex flex-col items-center w-full max-w-md mx-auto">
              <h3 className="text-xl font-bold text-yellow-400 mb-2 text-center tracking-wide">BTCBULL CLAIM AND TOKEN NOW LIVE!</h3>
              <p className="text-center text-yellow-200 mb-2 text-sm">
                You can now claim your BTCBULL tokens. Plus, stake your tokens to earn rewards!<br />
                Add <span className="text-yellow-300 font-mono break-all">0xc3f822e94c321dD3Ee53ca46B78098ea79b7ec8d</span> to your wallet to see your BTCBULL.
              </p>
              <div className="text-center text-2xl font-bold mt-2 mb-2 text-orange-400">USDT RAISED: $8,449,206.95</div>
              <div className="flex flex-col items-center gap-2 mb-2 w-full">
                <div className="flex items-center gap-2 text-yellow-300 justify-center w-full">
                  <span className="font-semibold">YOUR PURCHASED $BTCBULL =</span>
                  <span className="font-bold">0</span>
                  <Info size={16} className="text-yellow-300" />
                </div>
                <div className="flex items-center gap-2 text-yellow-300 justify-center w-full">
                  <span className="font-semibold">YOUR STAKEABLE $BTCBULL =</span>
                  <span className="font-bold">0</span>
                  <Info size={16} className="text-yellow-300" />
                </div>
              </div>
              <div className="flex flex-col gap-3 w-full mt-2 mb-2">
                <Button className="bg-orange-400 hover:bg-orange-500 text-black font-bold py-3 rounded-lg flex items-center justify-center gap-2 text-lg">
                  <span role="img" aria-label="uniswap">&#128007;</span> BUY ON UNISWAP
                </Button>
                <Button variant="outline" className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 rounded-lg border-yellow-400 text-lg">Connect Wallet</Button>
              </div>
              <div className="text-center mt-2 mb-2 w-full">
                <a href="#" className="text-green-400 font-bold underline">Don't have a wallet?</a>
              </div>
              <div className="text-center text-xs text-gray-300 mt-2 w-full">Powered by <span className="font-bold">Web3Payments</span></div>
            </div>
          </div>
        </div>

        {/* Hero Image for Desktop */}
        <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-1/2 opacity-80 pointer-events-none">
          <img 
            src={heroBanner} 
            alt="BTC Bull Token Hero" 
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
