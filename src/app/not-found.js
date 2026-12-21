import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "4rem" }}>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you requested doesn’t exist.</p>
      <Link href="/">Go Home</Link>
    </div>
  );
}
