import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { tickers } from "../redux/slice";

export function useStart() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(tickers.startConnecting());
  }, [dispatch]);
}
