import "../styles/globals.css";
import Sidebar from "../components/Sidebar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex">
        <Sidebar />
        <main className="ml-64 w-full p-8 bg-dark min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
