// Generates the same random quotes as server/server.js, right in the browser.
// Used when the socket server is not available (e.g. on GitHub Pages).

const FETCH_INTERVAL = 10000;
const TICKERS = ["AAPL", "GOOGL", "MSFT", "AMZN", "FB", "TSLA"];

function randomValue(min = 0, max = 1, precision = 0) {
  const random = Math.random() * (max - min) + min;
  return random.toFixed(precision);
}

function getQuotes() {
  return TICKERS.map((ticker) => ({
    ticker,
    exchange: "NASDAQ",
    price: randomValue(100, 300, 2),
    change: randomValue(0, 200, 2),
    change_percent: randomValue(0, 1, 2),
    dividend: randomValue(0, 1, 2),
    yield: randomValue(0, 2, 2),
    last_trade_time: new Date().toISOString(),
  }));
}

export function startSimulation(onQuotes) {
  onQuotes(getQuotes());
  const timer = setInterval(() => onQuotes(getQuotes()), FETCH_INTERVAL);
  return () => clearInterval(timer);
}
