"use client";

import { useState } from "react";
import QRCode from "qrcode";

export default function QRGenerator() {
  const [url, setUrl] = useState("");
  const [qr, setQr] = useState("");

  const generate = async () => {
    if (!url) return;
    const data = await QRCode.toDataURL(url, {
      width: 1024,
      margin: 4,
    });
    setQr(data);
  };

  const download = () => {
    const link = document.createElement("a");
    link.href = qr;
    link.download = "qr.png";
    link.click();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>QR Generator</h1>

      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL"
        style={{ width: 400, padding: 10 }}
      />

      <button onClick={generate} style={{ marginLeft: 10 }}>
        Generate
      </button>

      {qr && (
        <div style={{ marginTop: 20 }}>
          <img src={qr} width={256} />
          <br />
          <button onClick={download}>Download PNG</button>
        </div>
      )}
    </div>
  );
}
