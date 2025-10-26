const Footer = () => {
  return (
    <footer className="bg-black/80 border-t border-yellow-900 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap">
          <div className="w-full">
            <a
              href="#home"
              className="cursor-pointer flex items-center p-0 justify-center mt-3 mb-4"
            >
              <img
                src="https://btcbulltoken.com/assets/images/svg-icons/logo.png"
                alt="BTC-BULL"
                width="86"
                height="86"
                className="sm:ml-3"
              />
            </a>
            <div className="flex items-center justify-center flex-col sm:flex-row gap-4 sm:gap-0">
              <a
                href="/assets/documents/Terms-Conditions-BTCBULL.pdf"
                target="_blank"
                className="mx-3 underline text-yellow-100 hover:text-yellow-300"
              >
                Terms of Service
              </a>
              <a
                href="/assets/documents/COOKIES-BTCBULL.pdf"
                target="_blank"
                className="mx-3 underline text-yellow-100 hover:text-yellow-300"
              >
                Cookies
              </a>
              <a
                href="/assets/documents/PRIVACYDOC-BTCBULL.pdf"
                target="_blank"
                className="mx-3 underline text-yellow-100 hover:text-yellow-300"
              >
                Privacy Policy
              </a>
            </div>
            <p className="text-sm font-normal pt-4 text-center text-yellow-100">
              Disclaimer: BTC Bull Token is a speculative meme coin asset linked to the social and market value of Bitcoin. The cryptocurrency market carries the risk that you could lose all your capital. Nothing on this website is financial advice. DYOR and HODL to $1M!
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;