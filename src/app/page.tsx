import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Home</h1>
      <p>
        <Link href="/tools/qr">QR Generator</Link>
      </p>
    </div>
  );
}
