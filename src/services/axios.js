import axios from "axios";

const instance = axios.create({
  // THE API (cloud function) URL
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/challenge-4b2b2/us-central1/api",
});

export default instance;
