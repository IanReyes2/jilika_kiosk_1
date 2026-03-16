"use client";

import { useEffect, useState } from "react";
import { getNetworkInfo, isNetworkDeployment, config } from "@/lib/config";

interface NetworkInfo {
  hostname: string;
  port: string;
  protocol: string;
  fullUrl: string;
  isLocalhost: boolean;
  isNetwork: boolean;
}

export default function NetworkStatus() {
  const [networkInfo, setNetworkInfo] = useState<NetworkInfo | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNetworkInfo(getNetworkInfo());
  }, []);

  if (!networkInfo) return null;

  const isNetwork = isNetworkDeployment();

  return (
    <div className="fixed bottom-4 right-4 bg-white border rounded-lg shadow-lg p-3 max-w-xs">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div
            className={`w-2 h-2 rounded-full ${isNetwork ? "bg-green-500" : "bg-blue-500"}`}
          ></div>
          <span className="text-sm font-medium">
            {isNetwork ? "Network" : "Local"} Mode
          </span>
        </div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-xs text-gray-500 hover:text-gray-700"
        >
          {showDetails ? "Hide" : "Info"}
        </button>
      </div>

      {showDetails && (
        <div className="text-xs text-gray-600 space-y-1">
          <div>Host: {networkInfo.hostname}</div>
          <div>Port: {networkInfo.port || "3000"}</div>
          <div>URL: {config.appUrl}</div>
          {isNetwork && (
            <div className="text-green-600 font-medium">
              ✓ Accessible from network devices
            </div>
          )}
        </div>
      )}
    </div>
  );
}
