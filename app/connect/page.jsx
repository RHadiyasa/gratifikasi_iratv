"use client";
import { useEffect, useState } from "react";

export default function CheckPage() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const res = await fetch("/api/test");
        const data = await res.json();
        setStatus(data.message);
      } catch (err) {
        setStatus("Error: " + err.message);
      }
    };

    checkConnection();
  }, []);

  return <div>{status}</div>;
}
