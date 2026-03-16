// Configuration utilities for network adaptability

export const config = {
  // Application base URL - adapts to current environment
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",

  // API base URL - uses relative paths for automatic adaptation
  apiUrl: process.env.API_BASE_URL || "",

  // Application metadata
  appName: process.env.NEXT_PUBLIC_APP_NAME || "Jilika Fry Store",

  // Kiosk settings
  isKioskMode: process.env.NEXT_PUBLIC_KIOSK_MODE === "true",
  isTouchEnabled: process.env.NEXT_PUBLIC_TOUCH_ENABLED === "true",

  // Environment
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",
};

// Utility function to build full URLs
export const buildUrl = (path: string, baseUrl?: string): string => {
  const base = baseUrl || config.appUrl;
  // Remove trailing slash from base and leading slash from path
  const cleanBase = base.replace(/\/$/, "");
  const cleanPath = path.replace(/^\//, "");
  return `${cleanBase}/${cleanPath}`;
};

// Get current network info (client-side only)
export const getNetworkInfo = () => {
  if (typeof window === "undefined") return null;

  return {
    hostname: window.location.hostname,
    port: window.location.port,
    protocol: window.location.protocol,
    fullUrl: window.location.href,
    isLocalhost:
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1",
    isNetwork:
      window.location.hostname.match(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/) !==
      null,
  };
};

// Auto-detect if running on a network IP
export const isNetworkDeployment = (): boolean => {
  if (typeof window === "undefined") return false;
  const hostname = window.location.hostname;
  return (
    hostname !== "localhost" &&
    hostname !== "127.0.0.1" &&
    hostname !== "0.0.0.0"
  );
};
