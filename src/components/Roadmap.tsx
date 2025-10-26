import jetpackBull from "@/assets/jetpack-bull.png";
import { Copy } from "lucide-react";
import { useState } from "react";

const tokenomics = [
  { percent: 15, label: "Bull Fund" },
  { percent: 15, label: "Milestone Burn Fund" },
  { percent: 10, label: "$BTCBULL Airdrop" },
  { percent: 10, label: "Staking Distribution" },
  { percent: 10, label: "Exchange Liquidity" },
  { percent: 40, label: "PR and Marketing" },
];

const TOKEN_SUPPLY = "21,000,000,000";
const TOKEN_ADDRESS = "0xc3f822e94c321dD3Ee53ca46B78098ea79b7ec8d";

const Roadmap = () => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(TOKEN_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <section className="py-20 relative overflow-hidden bg-black min-h-[700px]">
      {/* Gold splatter background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute left-0 top-0 w-1/2 h-full">
          <div className="absolute left-0 top-0 w-40 h-40 bg-yellow-400 rounded-full blur-2xl opacity-40" />
          <div className="absolute left-20 top-32 w-24 h-24 bg-yellow-500 rounded-full blur-xl opacity-30" />
        </div>
        <div className="absolute right-0 bottom-0 w-1/2 h-full">
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-yellow-400 rounded-full blur-2xl opacity-40" />
          <div className="absolute right-20 bottom-32 w-20 h-20 bg-yellow-500 rounded-full blur-xl opacity-30" />
        </div>
      </div>
      {/* Bull image top left
      <div className="absolute -top-16 -left-16 z-20 hidden md:block">
        <img src={jetpackBull} alt="BTC Bull" className="w-72 drop-shadow-2xl" />
      </div> */}
      {/* Main tokenomics box */}
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
        <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
          <div className="w-full bg-black rounded-[2.5rem] border-[16px] border-yellow-400 shadow-2xl py-12 px-6 flex flex-col items-center" style={{ boxShadow: "0 0 80px #FFD700, 0 0 0 8px #FFD700 inset" }}>
            {/* Title */}
            <h2 className="text-6xl md:text-7xl font-black italic text-yellow-400 tracking-wide mb-8 glow-text text-center" style={{ letterSpacing: "3px", textShadow: "0 0 24px #FFD700, 0 0 4px #fff" }}>
              BTC BULL <span className="text-white">TOKENOMICS</span>
            </h2>
            {/* Divider line */}
            <div className="w-3/4 h-2 bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-400 rounded-full mb-10" />
            {/* Tokenomics Circles - horizontal alignment */}
            <div className="flex flex-row flex-wrap justify-center gap-16 mb-14 w-full">
              {tokenomics.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center min-w-[120px]">
                  <div className="relative w-32 h-32 flex items-center justify-center mb-2">
                    <div className="absolute inset-0 rounded-full border-[12px] border-yellow-400" style={{ boxShadow: "0 0 40px #FFD700, 0 0 0 8px #FFD700 inset" }} />
                    <div className="absolute inset-4 rounded-full border-[8px] border-yellow-700 bg-black" style={{ boxShadow: "0 0 16px #FFD700" }} />
                    <span className="relative z-10 text-3xl font-extrabold italic text-yellow-400" style={{ textShadow: "0 0 20px #FFD700" }}>{item.percent}%</span>
                  </div>
                  <div className="text-center text-white font-black text-xl leading-tight mt-2">
                    {item.label.split(" ").map((word, i) => (
                      <span key={i} className="block">{word}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {/* Total Supply */}
            <div className="text-center mb-12">
              <span className="text-5xl md:text-6xl font-extrabold italic text-white tracking-widest glow-text" style={{ letterSpacing: "3px", textShadow: "0 0 24px #FFD700" }}>
                TOTAL SUPPLY:
              </span>
              <span className="text-5xl md:text-6xl font-extrabold italic text-yellow-400 ml-6 tracking-widest glow-text" style={{ letterSpacing: "3px", textShadow: "0 0 24px #FFD700" }}>
                {TOKEN_SUPPLY}
              </span>
            </div>
            {/* Token Address */}
            <div className="flex flex-col items-center">
              <div className="bg-black border-4 border-yellow-400 rounded-full px-12 py-6 flex items-center gap-6 text-yellow-200 font-black text-2xl shadow-lg" style={{ boxShadow: "0 0 32px #FFD700, 0 0 0 8px #FFD700 inset" }}>
                <span>Token Address :</span>
                <span className="font-mono text-yellow-100 text-xl select-all border-2 border-yellow-400 rounded px-2 py-1 bg-yellow-900/60" style={{ boxShadow: "0 0 8px #FFD700" }}>{TOKEN_ADDRESS}</span>
                <button onClick={handleCopy} className="focus:outline-none">
                  <Copy className="w-8 h-8 text-yellow-300 cursor-pointer" />
                </button>
              </div>
              {copied && (
                <span className="mt-4 text-yellow-400 text-lg font-black animate-pulse">Copied!</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
