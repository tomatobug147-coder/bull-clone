import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const newsItems = [
  {
    title: "The Ripple Effect of U.S. Inflation on Bitcoin Prices - OneSafe Blog",
    description: "U.S. inflation data profoundly influences Bitcoin prices. Explore how CPI impacts cryptocurrency investments and market sentiment among institutional players.",
    image: "https://cdn.prod.website-files.com/65202616cfa1bf1882f3db51/68fd66d24427b2f35e966f89_68fd664b6bbea7db600af9fe_lastImage.png",
    link: "https://www.onesafe.io/blog/us-inflation-impact-on-bitcoin-prices",
    date: "Sun, 26 Oct 2025 00:00:00 GMT"
  },
  {
    title: "Money Will Pour In – CEO Predicts Bitcoin Will Explode To $180K",
    description: "According to VanEck’s Mid-October 2025 ChainCheck, Bitcoin could climb much higher if several big pieces line up. The firm ties Bitcoin’s long-run gains to broad money growth and futures market flows, and it lays out a path that reaches as high as $180,000 before the current bull market ends.VanEck…",
    image: "https://s.tradingview.com/static/images/illustrations/news-story.jpg",
    link: "https://www.tradingview.com/news/newsbtc:0b2d966f7094b:0-money-will-pour-in-ceo-predicts-bitcoin-will-explode-to-180k/",
    date: "Sat, 25 Oct 2025 22:00:24 GMT"
  },
  {
    title: "Bitcoin Latest Green Candle Sparks Questions – Is A Real Reversal In Sight?",
    description: "CryptoWzrd, in his latest daily technical outlook, noted that Bitcoin managed to close in the green, but the candle remains indecisive, signaling that a clear reversal is yet to form. He added that more healthy bullish candles are needed to confirm a shift in momentum. For now, his attention is on…",
    image: "https://s.tradingview.com/static/images/illustrations/news-story.jpg",
    link: "https://www.tradingview.com/news/newsbtc:d0449ca78094b:0-bitcoin-latest-green-candle-sparks-questions-is-a-real-reversal-in-sight/",
    date: "Sat, 25 Oct 2025 21:00:10 GMT"
  },
  {
    title: "Tether-backed Rumble will debut Bitcoin tipping for its 51 million monthly users in December",
    description: "Rumble Wallet will soon support payments and tips in Bitcoin, USDT, and Tether Gold for its 51 million monthly active users.",
    image: "https://www.tbstat.com/cdn-cgi/image/format=webp,q=75/wp/uploads/2024/05/20240513_Bitcoin_News_10.jpg",
    link: "https://www.theblock.co/post/376178/tether-backed-rumble-will-debut-bitcoin-tipping-for-its-51-million-monthly-users-in-december",
    date: "Sat, 25 Oct 2025 20:53:39 GMT"
  },
  {
    title: "Here’s How High The Bitcoin Price Would Be If It Catches Up With The Stock Market",
    description: "The US stock market has just achieved a historic milestone, closing at its highest weekly levels ever recorded. The S&P 500 finished the week at 6,791.68 while the US 100 Index reached 25,358.15, both setting new all-time highs.Easing inflation data, strong corporate earnings, and expectations of F…",
    image: "https://s.tradingview.com/static/images/illustrations/news-story.jpg",
    link: "https://www.tradingview.com/news/newsbtc:53779f01a094b:0-here-s-how-high-the-bitcoin-price-would-be-if-it-catches-up-with-the-stock-market/",
    date: "Sat, 25 Oct 2025 19:30:43 GMT"
  },
  {
    title: "Elon Musk's SpaceX Shakes Up Bitcoin Market With $133 Million Transfer",
    description: "SpaceX, the space exploration company led by Elon Musk, has reportedly transferred over $133 million in Bitcoin (CRYPTO: BTC), causing a stir in the cryptocurrency market. The blockchain analytics firm Arkham Intelligence disclosed that SpaceX moved a total of 1,215 Bitcoin to various addresses. This transfer occurred merely days after the company relocated a similar quantity to addresses under its control. On Friday, the firm announced via X, “SpaceX just moved funds totalling $133.7 million. T",
    image: "https://media.zenfs.com/en/Benzinga/569aa20eaf878fdff52275b98ba91343",
    link: "https://finance.yahoo.com/news/elon-musks-spacex-shakes-bitcoin-191617879.html",
    date: "Sat, 25 Oct 2025 19:16:17 GMT"
  },
  {
    title: "SpaceX Transfers Another $134 Million Worth Of Bitcoin To Unknown Wallets",
    description: "Elon Musk’s space exploration company, SpaceX, shifted $133.7 million worth of Bitcoin on Friday, marking the second major transaction in less than a week",
    image: "https://s.tradingview.com/static/images/illustrations/news-story.jpg",
    link: "https://www.tradingview.com/news/zycrypto:0efe7e71b094b:0-spacex-transfers-another-134-million-worth-of-bitcoin-to-unknown-wallets/",
    date: "Sat, 25 Oct 2025 18:39:33 GMT"
  },
  {
    title: "Rumble Launches Bitcoin Tipping at Lugano PlanB Event in Switzerland",
    description: "Streaming platform Rumble has announced the launch of a Bitcoin tipping feature that allows users to donate directly to creators and influencers in BTC. The feature debuted at the Lugano PlanB event on Friday, a conference hosted annually in Switzerland that brings together Bitcoin-focused world leaders, technologists, and entrepreneurs. Rumble ...",
    image: "https://media.zenfs.com/en/coinspeaker_us_106/fca3230d114904c4503e9026661f02d7",
    link: "https://www.coinspeaker.com/rumble-launches-bitcoin-tipping-at-lugano-planb-event-in-switzerland/",
    date: "Sat, 25 Oct 2025 16:53:46 GMT"
  },
  {
    title: "Bitcoin ‘True Bull Run’ May Yet To Begin — Analyst Explains Why",
    description: "The Bitcoin price action has been somewhat impressive in 2025, as the flagship cryptocurrency ascended from around $93,300 in early January to its current all-time-high price of $126,000 this month. While the digital asset saw a couple of resets along the way, it continued to put in new highs, refl…",
    image: "https://s.tradingview.com/static/images/illustrations/news-story.jpg",
    link: "https://www.tradingview.com/news/newsbtc:584051e24094b:0-bitcoin-true-bull-run-may-yet-to-begin-analyst-explains-why/",
    date: "Sat, 25 Oct 2025 16:30:35 GMT"
  },
  {
    title: "Mueller Furniture adds bitcoin as customer payment option - Furniture Today",
    description: "The fourth-generation family-owned business is one of the first independently owned furniture retailers in the region to embrace cryptocurrency.",
    image: "https://www.furnituretoday.com/wp-content/uploads/2025/10/bitcoin-Depositphotos_568907466_S.webp",
    link: "https://www.furnituretoday.com/furniture-retailer/mueller-furniture-adds-bitcoin-as-customer-payment-option/",
    date: "Sat, 25 Oct 2025 16:01:48 GMT"
  },
  {
    title: "Ethereum Overtakes Bitcoin in Corporate Holdings As Institutional Appetite Skyrockets",
    description: "Ethereum treasury companies have overtaken their Bitcoin counterparts in terms of the percentage of total supply of each asset held.…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/image-1761300798725.png",
    link: "https://coinnews.com/news/ethereum-overtakes-bitcoin-in-corporate-holdings-as-institutional-appetite-skyrockets/",
    date: "Fri, 24 Oct 2025 10:13:34 GMT"
  },
  {
    title: "Bitcoin Price Climbs 1% As Tesla Gains $80M On BTC Reserves",
    description: "The Bitcoin price climbed over 1% in the past 24 hours to trade at $109,498 as of 6:58 a.m. EST…",
    image: "https://coinnews.com/wp-content/uploads/2024/09/ChatGPT-Image-Jul-30-2025-at-05_04_22-PM-e1753891542417.webp",
    link: "https://coinnews.com/news/bitcoin-price-climbs-1-as-tesla-gains-80m-on-btc-reserves/",
    date: "Thu, 23 Oct 2025 15:08:06 GMT"
  },
  {
    title: "Japan Considers Rule Change To Allow Banks Hold and Trade Bitcoin and Other Cryptos",
    description: "Japan’s Financial Services Agency (FSA) is considering reviewing rules that could allow banks to buy, hold, and trade Bitcoin and…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/image-1760957711298.png",
    link: "https://coinnews.com/news/japan-considers-rule-change-to-allow-banks-hold-and-trade-bitcoin-and-other-cryptos/",
    date: "Mon, 20 Oct 2025 10:56:26 GMT"
  },
  {
    title: "Bitcoin Crashes To $105K As ETFs Record Net Outflows, Cardano Falls Below Critical Support",
    description: "The crypto market is experiencing yet another major breakdown this week, with the Bitcoin price crashing to the support level…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/stock-image_optimized-37.jpg",
    link: "https://coinnews.com/news/bitcoin-crashes-to-105k-as-etfs-record-net-outflows-cardano-falls-below-critical-support/",
    date: "Fri, 17 Oct 2025 15:01:00 GMT"
  },
  {
    title: "Corporate Bitcoin Holdings Cross 1 Million BTC, 48 New Treasuries Created Over the Last Quarter",
    description: "In the third quarter, 48 new Bitcoin treasuries were created as public companies accumulated BTC at one of the fastest…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/stock-image_optimized-36.jpg",
    link: "https://coinnews.com/news/corporate-bitcoin-holdings-cross-1-million-btc-48-new-treasuries-created-over-the-last-quarter/",
    date: "Thu, 16 Oct 2025 10:57:07 GMT"
  },
  {
    title: "Crypto Market Dips Again As China Hits Back on the U.S. Where Will Bitcoin and Solana Go Next?",
    description: "On Friday, the crypto market recorded its biggest 24-hour liquidation in history, $19 billion, as U.S. President Donald Trump announced…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/stock-image_optimized-34.jpg",
    link: "https://coinnews.com/news/crypto-market-dips-again-as-china-hits-back-on-the-u-s-where-will-bitcoin-and-solana-go-next/",
    date: "Tue, 14 Oct 2025 12:51:19 GMT"
  },
  {
    title: "Bitcoin Could Explode Higher As Gold Hits New All-Time High Near $4k, Key Metrics Suggest XRP Breakout is Near",
    description: "Strengthened by the U.S. shutdown, the price of gold has surged to $3,976 per ounce for the first time. With…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/stock-image_optimized-27.jpg",
    link: "https://coinnews.com/news/bitcoin-could-explode-higher-as-gold-hits-new-all-time-high-near-4k-key-metrics-suggest-xrp-breakout-is-near/",
    date: "Tue, 07 Oct 2025 15:21:00 GMT"
  },
  {
    title: "Bitcoin Hits New Record Above $125K Amid Shutdown and ETF Surge",
    description: "Bitcoin has surged past $125K for the first time amid U.S. shutdown turmoil, record ETF inflows and growing demand for…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/ChatGPT-Image-Oct-6-2025-at-03_09_46-PM-e1759759885405.webp",
    link: "https://coinnews.com/news/bitcoin-hits-new-record-above-125k-amid-shutdown-and-etf-surge/",
    date: "Mon, 06 Oct 2025 14:14:21 GMT"
  },
  {
    title: "Bitcoin Bulls Target $150K in Uptober Rally, Ethereum Forms Pattern for Breakout Rally",
    description: "The “Uptober” hype is already living up to expectations, with the Bitcoin (BTC) price rallying to a new all-time high…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/stock-image_optimized-25.jpg",
    link: "https://coinnews.com/news/bitcoin-bulls-target-150k-in-uptober-rally-ethereum-forms-pattern-for-breakout-rally/",
    date: "Mon, 06 Oct 2025 13:41:44 GMT"
  },
  {
    title: "Bitcoin Price Prediction: BTC Tops $120K As ETFs Pull In $627.2 Million, Extend Inflows Streak",
    description: "The Bitcoin price rose over 1% in the past 24 hours to trade at $120,374 as of 5:26 a.m. EST…",
    image: "https://coinnews.com/wp-content/uploads/2025/10/Bitcoin-Price-Prediction-BTC-Tops-120K-As-ETFs-Pull-In-627.2-Million-Extend-Inflows-Streak.jpeg",
    link: "https://coinnews.com/news/bitcoin-price-prediction-btc-tops-120k-as-etfs-pull-in-627-2-million-extend-inflows-streak/",
    date: "Fri, 03 Oct 2025 13:02:18 GMT"
  }
];

const News = () => {
  return (
    <section id="news" className="news py-20 bg-black">
      <div className="text-center">
        <h2 className="section-title no-bg mb-5">
          <span className="text-secondary me-1">Bullish</span>
          <span className="text-white">&nbsp;Bitcoin News</span>
        </h2>
      </div>
      <div className="flex news-container w-full">
        <Carousel className="w-full">
          <CarouselContent className="-ml-2 md:-ml-4">
            {newsItems.map((item, index) => (
              <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="news-card flex flex-col">
                  <a target="_blank" rel="noopener noreferrer" className="news-cont flex flex-col flex-1" href={item.link}>
                    <p className="date news-title text-lg font-semibold mb-3">{item.title}</p>
                    <div className="desc flex-1">
                      <div className="flex flex-col gap-4">
                        <img src={item.image} alt="" className="w-full h-40 object-cover rounded" />
                        <div className="text-sm text-gray-300 leading-relaxed">{item.description}</div>
                      </div>
                    </div>
                    <div className="mt-auto">
                      <div className="flex items-center gap-2 mb-3">
                        <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                          <path d="M11.5 1.25H10.25V1C10.25 0.801088 10.171 0.610322 10.0303 0.46967C9.88968 0.329018 9.69891 0.25 9.5 0.25C9.30109 0.25 9.11032 0.329018 8.96967 0.46967C8.82902 0.610322 8.75 0.801088 8.75 1V1.25H4.25V1C4.25 0.801088 4.17098 0.610322 4.03033 0.46967C3.88968 0.329018 3.69891 0.25 3.5 0.25C3.30109 0.25 3.11032 0.329018 2.96967 0.46967C2.82902 0.610322 2.75 0.801088 2.75 1V1.25H1.5C1.16848 1.25 0.850537 1.3817 0.616117 1.61612C0.381696 1.85054 0.25 2.16848 0.25 2.5V12.5C0.25 12.8315 0.381696 13.1495 0.616117 13.3839C0.850537 13.6183 1.16848 13.75 1.5 13.75H11.5C11.8315 13.75 12.1495 13.6183 12.3839 13.3839C12.6183 13.1495 12.75 12.8315 12.75 12.5V2.5C12.75 2.16848 12.6183 1.85054 12.3839 1.61612C12.1495 1.3817 11.8315 1.25 11.5 1.25ZM2.75 2.75C2.75 2.94891 2.82902 3.13968 2.96967 3.28033C3.11032 3.42098 3.30109 3.5 3.5 3.5C3.69891 3.5 3.88968 3.42098 4.03033 3.28033C4.17098 3.13968 4.25 2.94891 4.25 2.75H8.75C8.75 2.94891 8.82902 3.13968 8.96967 3.28033C9.11032 3.42098 9.30109 3.5 9.5 3.5C9.69891 3.5 9.88968 3.42098 10.0303 3.28033C10.171 3.13968 10.25 2.94891 10.25 2.75H11.25V4.25H1.75V2.75H2.75ZM1.75 12.25V5.75H11.25V12.25H1.75Z" fill="#9B9CA1"></path>
                        </svg>
                        <p className="date text-xs text-white mb-0 mt-1">{item.date}</p>
                      </div>
                    </div>
                  </a>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <img src="https://btcbulltoken.com/assets/images/svg-icons/grey-bottom-border.svg" alt="border" className="footer-chain w-full d-none d-md-block" />
    </section>
  );
};

export default News;