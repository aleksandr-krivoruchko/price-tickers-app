import { io } from "socket.io-client";
import toast from "react-hot-toast";
import { tickers } from "./slice";
import { startSimulation } from "./simulation";

// Socket server address. In development it defaults to the local server;
// in a production build (GitHub Pages) it is used only when explicitly set.
const URL =
  process.env.REACT_APP_SOCKET_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:4000" : "");

const tickersMiddleware = (store) => {
  let started = false;

  const onQuotes = (quotes) => store.dispatch(tickers.quotes(quotes));

  const runDemo = () => {
    toast("Server is unavailable, showing demo data", { icon: "ℹ️" });
    startSimulation(onQuotes);
  };

  return (next) => (action) => {
    if (!tickers.startConnecting.match(action) || started) {
      return next(action);
    }
    started = true;
    const result = next(action);

    if (!URL) {
      runDemo();
      return result;
    }

    const socket = io(URL, { reconnection: false, timeout: 3000 });
    socket.on("connect", () => {
      store.dispatch(tickers.connectionEstablished());
      socket.emit("start");
    });
    socket.on("ticker", onQuotes);
    socket.on("connect_error", () => {
      socket.disconnect();
      runDemo();
    });

    return result;
  };
};

export default tickersMiddleware;
