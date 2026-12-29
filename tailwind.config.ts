import type { Config } from "tailwindcss";
const config: Config = { content:["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"], theme:{extend:{colors:{base:"#0B0D12",panel:"#171C26",line:"#272E3B",accent:"#A78BFA"}}},plugins:[]};
export default config;
