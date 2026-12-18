# price-tickers-app

Real-time stock price tickers (React + Redux + socket.io).

**Live demo:** https://aleksandr-krivoruchko.github.io/price-tickers-app/

The live demo runs without a server: when the socket server is not reachable,
the client generates the same random quotes in the browser (demo mode).

## Run locally with the server

```bash
cd server && npm install && npm start      # http://localhost:4000
cd client && npm install && npm start      # http://localhost:3000
```

To point a production build at a deployed server, set `REACT_APP_SOCKET_URL`.
