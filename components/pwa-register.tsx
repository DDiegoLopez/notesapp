"use client";

import { useEffect } from "react";

export default function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    const register = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js");
        // Listen for updates and prompt reload when a new SW is installed
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (!newWorker) return;
          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              // New content is available; refresh to update.
              // You may replace with a toast UI if desired.
              console.info("New version available. Reloading to update...");
              setTimeout(() => window.location.reload(), 500);
            }
          });
        });
      } catch (error) {
        console.error("SW registration failed", error);
      }
    };

    register();
  }, []);

  return null;
}
