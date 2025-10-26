
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import aboutBull from "@/assets/about-bull.png";
import { Coins, Flame, TrendingUp } from "lucide-react";
import React from "react";

const milestones = [
  { label: "BTC $100K - ", highlight: "Token Sale Starts!", icon: "🟡" },
  { label: "BTC $125K - ", highlight: "Token Burn!", icon: "🟠" },
  { label: "BTC $150K - ", highlight: "BTC Airdrop!", icon: "🟢" },
  { label: "BTC $175K - ", highlight: "Token Burn!", icon: "🟠" },
  { label: "BTC $200K - ", highlight: "BTC Airdrop!", icon: "🟢" },
  { label: "BTC $225K - ", highlight: "Token Burn!", icon: "🟠" },
  { label: "BTC $250K - ", highlight: "$BTCBULL Airdrop!", icon: "🟢" },
];

const About = () => {
  const features = [
    {
      icon: <Coins className="w-8 h-8 text-primary" />,
      title: "Earn Bitcoin Airdrops!",
      description:
        "Hold $BTCBULL tokens to receive BTC airdrops as the price of the greatest asset rises! A huge $BTCBULL airdrop also awaits the strongest hodlers when BTC hits $250,000.",
    },
    {
      icon: <Flame className="w-8 h-8 text-primary" />,
      title: "Token Burn Milestones",
      description:
        "Each time BTC goes up by another $25K, we either burn a percentage of the $BTCBULL token supply, or airdrop BTC to our loyal holders. We burn and we rise, and repeat!",
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Stake to Earn",
      description:
        "Built on Ethereum with high APY staking in a secure smart contract, $BTCBULL rewards will be issued to stakers for the duration of the Community Sale.",
    },
  ];

  return (
    <>
      <section
        className="relative flex flex-col md:flex-row items-stretch justify-between bg-gradient-to-br from-[#14222e] to-[#1a2a38] rounded-[48px] border-[6px] border-yellow-400 p-6 md:p-12 min-h-[400px] shadow-[0_0_40px_10px_rgba(255,215,0,0.15)] mb-12"
        style={{ overflow: 'hidden' }}
      >
        <div className="flex-1 flex flex-col justify-center z-10">
          <h2 className="text-4xl md:text-5xl font-black italic leading-tight text-yellow-400 drop-shadow-[0_2px_0_#FFD700] tracking-wide mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            THE OFFICIAL
            <span className="text-white ml-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              BITCOIN MEME COIN
            </span>
          </h2>
          <p className="text-white text-lg md:text-xl font-medium mb-6 max-w-xl">
            Bitcoin is the best-performing asset in history with an AAR of 230% – up more than 200 million percent since inception. Now jump on board for the ride of your life as the BTC Bull stampedes towards $250K BTC and beyond!
          </p>
          <button
            className="font-bold text-lg px-10 py-4 border-2 border-yellow-400 rounded-full bg-black text-white hover:bg-yellow-400 hover:text-black transition-all shadow-[0_0_20px_#FFD700] outline outline-yellow-400 outline-2"
          >
            Buy Now
          </button>
        </div>
        <div className="flex-1 flex justify-end items-center z-0 relative mt-8 md:mt-0">
          <div className="border-4 border-yellow-400 rounded-[32px] bg-[#14222e] p-2 shadow-[0_0_40px_10px_rgba(255,215,0,0.15)]">
            <img
              src="https://btcbulltoken.com/assets/images/webp/about-bull.webp"
              alt="BTC Bull"
              className="w-[320px] md:w-[400px] drop-shadow-xl rounded-[24px]"
              style={{ objectFit: 'contain' }}
            />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-0">
        {features.map((feature, index) => (
          <Card key={index} className="bg-gradient-to-br from-[#14222e] to-[#1a2a38] border-4 border-yellow-400 p-6 shadow-[0_0_20px_5px_rgba(255,215,0,0.15)]">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 p-3 rounded-full bg-black border-2 border-yellow-400">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-3">{feature.title}</h3>
              <p className="text-white/90">{feature.description}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Banner strip (place your screenshot image at public/banner-tanks.jpg) */}
      <div
        className="w-full rounded-[32px] overflow-hidden mt-12 border-4 border-yellow-400"
        style={{
          height: 350,
          backgroundImage: `url('/banner-tanks.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="w-full h-full bg-gradient-to-b from-transparent to-black/60 flex items-end">
          <div className="p-6 md:p-6 text-right w-full ">
              <img src="https://btcbulltoken.com/assets/images/webp/token-trucks.webp"></img>
          </div>
        </div>
      </div>
      {/* Improved Roadmap Section */}
      <section className="relative bg-[#10131a] rounded-[40px] border-[6px] border-yellow-400 p-0 max-w-6xl mx-auto mt-12 shadow-[0_0_40px_10px_rgba(255,215,0,0.15)] flex flex-col items-center justify-center overflow-hidden">
        {/* Header and Description */}
        <div className="w-full px-8 pt-8 pb-4 text-center border-b-2 border-yellow-400">
          <h2 className="text-5xl md:text-6xl font-black italic text-yellow-400 drop-shadow-[0_2px_0_#FFD700] tracking-wide mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            BTC BULL TOKEN <span className="text-white bg-yellow-400 px-3 py-1 rounded-lg ml-2">ROADMAP</span>
          </h2>
          <p className="text-xl md:text-2xl mt-2 text-gray-200 font-medium max-w-3xl mx-auto">
            The BTC Bull brings glory and rewards to all believers. Along the inevitable path to a BTC price beyond $1M, BTC Bull will burn token supply as the BTC price increases and airdrop BTC to the strongest hodlers! Plus, a huge $BTCBULL airdrop at $250K BTC!
          </p>
        </div>
        <div className="flex flex-col md:flex-row w-full items-stretch justify-center px-4 py-8 gap-0 md:gap-0">
          {/* Milestones List */}
          <div className="flex-1 flex flex-col justify-center items-start pl-8 pr-2 py-6 bg-transparent min-w-[320px] max-w-[420px]">
            <h3 className="text-3xl font-bold mb-6 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>Project Milestones</h3>
            <ul className="space-y-6">
              {milestones.map((m, idx) => (
                <li key={idx} className="flex items-center gap-4 text-xl font-semibold">
                  <span className="text-3xl">{m.icon}</span>
                  <span className="text-yellow-400 font-bold">{m.label}</span>
                  <span className="italic font-bold" style={{ color: idx % 2 === 0 ? '#FFD600' : '#4ade80' }}>{m.highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Roadmap Chart Area */}
          <div className="flex-1 flex items-center justify-center py-6 pr-8 pl-2 relative min-w-[340px] max-w-[600px]">
            <div className="relative w-full h-[340px] bg-[#181c24] rounded-[32px] border-4 border-yellow-400 shadow-lg flex items-center justify-center">
              <svg viewBox="0 0 400 320" className="absolute inset-0 w-full h-full">
                <rect x="10" y="10" width="380" height="300" rx="40" fill="#10131a" stroke="#FFD600" strokeWidth="8" />
                {/* Milestone path */}
                <polyline points="40,280 90,220 150,180 210,140 270,100 330,60 370,40" fill="none" stroke="#FFD600" strokeWidth="7" />
                {/* Milestone circles */}
                {[280,220,180,140,100,60,40].map((y, i) => (
                  <circle key={i} cx={40 + i*50} cy={y} r="18" fill="#FFD600" stroke="#fff" strokeWidth="5" />
                ))}
                {/* BTC icons */}
                {[280,180,100].map((y, i) => (
                  <text key={i} x={40 + i*110} y={y+10} fontSize="28" textAnchor="middle" fill="#FF9900" fontWeight="bold">₿</text>
                ))}
                {/* Parachute/airdrop icons (simple box for now) */}
                <rect x="250" y="80" width="32" height="32" rx="8" fill="#4ade80" stroke="#fff" strokeWidth="3" />
                <rect x="310" y="50" width="32" height="32" rx="8" fill="#4ade80" stroke="#fff" strokeWidth="3" />
                <rect x="190" y="120" width="32" height="32" rx="8" fill="#4ade80" stroke="#fff" strokeWidth="3" />
                {/* Y-axis labels */}
                {['$100K','$125K','$150K','$175K','$200K','$225K','$250K'].map((label, i) => (
                  <text key={label} x="390" y={280-i*40} fontSize="18" fill="#fff" textAnchor="end" fontWeight="bold">{label}</text>
                ))}
              </svg>
              {/* Parachute box images (optional, for more realism) */}
              {/* <img src="/parachute.png" className="absolute" style={{ left: 250, top: 80, width: 32 }} /> */}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
