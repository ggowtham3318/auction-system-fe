import axios from "axios";

/**
 * Pre-configured Axios instance.
 *
 * In development the Vite proxy forwards /auctions, /players, /teams, /bids
 * to http://localhost:8080, so we use relative URLs (no origin).
 * For production, set VITE_API_BASE to the real backend URL.
 */
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE ?? "",
  headers: { "Content-Type": "application/json" },
  timeout: 10_000,
});

export default axiosClient;
