export const api =
  import.meta.env.MODE === "production"
    ? "https://api.pgmartin.com.au"
    : "http://localhost:1337/api";
