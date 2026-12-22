import type { Config } from "tailwindcss";
const config: Config = {
  content:["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme:{extend:{colors:{ink:"#101b35",clinic:"#0864d9","ice-blue":"#edf6ff"},boxShadow:{soft:"0 18px 60px rgba(20,53,93,.09)"}}},
  plugins:[]
};
export default config;