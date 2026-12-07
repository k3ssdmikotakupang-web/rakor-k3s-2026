// js/supabase.js
const DEFAULT_SB_URL = "https://nsdyizwstyxxshbfgybk.supabase.co";
const DEFAULT_SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5zZHlpendzdHl4eHNoYmZneWJrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MTA5NjAsImV4cCI6MjExMjE4Njk2MH0.crxLRx3tWuUDLMU2cNYx-tvvtiYbhBhxkw__uOtPhr0";

export const sb = window.supabase.createClient(DEFAULT_SB_URL, DEFAULT_SB_KEY);

export function toast(msg) {
  const el = document.getElementById("toastBanner");
  document.getElementById("toastText").textContent = msg;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 2600);
}
