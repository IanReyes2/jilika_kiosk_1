#!/usr/bin/env node

/**
 * Jilika Kiosk Deployment Helper
 * Helps configure and deploy the app for different network environments
 */

import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = [];

  Object.keys(interfaces).forEach((iface) => {
    interfaces[iface].forEach((details) => {
      if (details.family === "IPv4" && !details.internal) {
        ips.push(details.address);
      }
    });
  });

  return ips;
}

function detectEnvironment() {
  const ips = getLocalIPs();
  const hasNetworkIP = ips.length > 0;

  return {
    platform: os.platform(),
    localIPs: ips,
    hasNetworkIP,
    recommendedIP: hasNetworkIP ? ips[0] : "localhost",
  };
}

function updateEnvFile(ip) {
  const envPath = path.join(__dirname, "..", ".env.local");
  let envContent = "";

  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, "utf8");
  } else {
    envContent = fs.readFileSync(
      path.join(__dirname, "..", ".env.example"),
      "utf8",
    );
  }

  // Update the APP_URL
  const appUrl = `http://${ip}:3000`;
  envContent = envContent.replace(
    /NEXT_PUBLIC_APP_URL=.*/,
    `NEXT_PUBLIC_APP_URL="${appUrl}"`,
  );

  fs.writeFileSync(envPath, envContent);
  console.log(`✅ Updated .env.local with APP_URL: ${appUrl}`);
}

function showDeploymentOptions(env) {
  console.log("\n🌐 Jilika Kiosk - Network Deployment Options\n");

  console.log("Available IP addresses:");
  env.localIPs.forEach((ip, index) => {
    console.log(`  ${index + 1}. ${ip}`);
  });
  console.log("  L. localhost (development only)\n");

  console.log("Recommended commands:");
  console.log(
    `  npm run dev:network    # Run on all interfaces (${env.recommendedIP}:3000)`,
  );
  console.log(`  npm run start:network  # Production on all interfaces`);
  console.log("");
  console.log("Access URLs:");
  env.localIPs.forEach((ip) => {
    console.log(`  http://${ip}:3000`);
  });
  console.log("");
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  const env = detectEnvironment();

  console.log("🔍 Detecting network configuration...");
  console.log(`Platform: ${env.platform}`);
  console.log(`Local IPs: ${env.localIPs.join(", ") || "None detected"}`);

  switch (command) {
    case "setup":
      if (args[1]) {
        // Use specific IP
        updateEnvFile(args[1]);
      } else {
        // Use detected IP
        updateEnvFile(env.recommendedIP);
      }
      showDeploymentOptions(env);
      break;

    case "start":
      updateEnvFile(env.recommendedIP);
      console.log("\n🚀 Starting network server...");
      execSync("npm run dev:network", { stdio: "inherit" });
      break;

    case "info":
      showDeploymentOptions(env);
      break;

    default:
      console.log("\n📋 Jilika Kiosk Deployment Helper\n");
      console.log("Usage:");
      console.log(
        "  node scripts/deploy.js setup          # Setup for detected network IP",
      );
      console.log(
        "  node scripts/deploy.js setup <IP>     # Setup for specific IP",
      );
      console.log(
        "  node scripts/deploy.js start          # Setup and start network server",
      );
      console.log(
        "  node scripts/deploy.js info           # Show network information\n",
      );
      showDeploymentOptions(env);
  }
}

// Run main if this file is executed directly
main();
