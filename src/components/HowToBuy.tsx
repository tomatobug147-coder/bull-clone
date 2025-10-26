import { Card } from "@/components/ui/card";
import { Wallet, CreditCard, Coins } from "lucide-react";

// Placeholder for BULL logo (replace with actual logo if available)
const BullLogo = () => (
  <span className="ml-2 text-xs font-black text-primary bg-card/80 px-2 py-1 rounded shadow">BULL</span>
);

const HowToBuy = () => {
  const steps = [
    {
      number: "1",
      title: "STEP 1:",
      description:
        "To capitalize on BTC Bull and the Bitcoin bull run, you need a DeFi crypto wallet such as MetaMask, Trust or Best Wallet. Connect it to the presale widget at the top of this page.",
    },
    {
      number: "2",
      title: "STEP 2:",
      description:
        "Have ETH or USDT to proceed. Make a deposit or buy crypto directly in Best Wallet to fund your $BTCBULL purchase. Make sure you have enough ETH left over to pay for gas fees.",
    },
    {
      number: "3",
      title: "STEP 3:",
      description:
        "Staking is available on Ethereum to increase your $BTCBULL holdings. If you choose to stake, follow the prompts on the widget. The APY is dynamic and could change over time.",
    },
    {
      number: "4",
      title: "STEP 4:",
      description:
        "After completing your purchase, your $BTCBULL token balance will be displayed on the buy widget. These tokens can be claimed once the BTC Bull presale has sold out or timed out.",
    },
  ];

  return (
    <section id="how-to-buy" className="py-20 bg-gradient-to-b from-[#0a101a] to-[#1a2232]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-yellow-400 text-4xl md:text-5xl font-black tracking-wide uppercase drop-shadow-lg" style={{fontFamily: 'Orbitron, sans-serif'}}>
            HOW TO BUY BTC'S BEST CRYPTO PRESALE
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0 max-w-6xl mx-auto relative">
          {steps.map((step, index) => (
            <div key={index} className="relative flex-1 flex justify-center md:items-start items-center">
              {/* Connector Line & Dots */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-32 h-0.5 bg-gradient-to-r from-yellow-400 to-transparent z-0">
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-yellow-400 rounded-full border-4 border-[#232b3a] shadow-lg" />
                </div>
              )}

              <Card className={`p-8 h-full bg-[#232b3a]/80 backdrop-blur-md border-yellow-400/30 shadow-2xl hover:border-yellow-400/60 transition-all hover:scale-105 hover:shadow-yellow-400/40 rounded-xl relative rotate-${index % 2 === 0 ? '[-3]' : '[3]'} md:rotate-0`}>
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 text-3xl font-black drop-shadow">{step.title}</span>
                    <BullLogo />
                  </div>
                  <p className="text-white text-base md:text-lg leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToBuy;
