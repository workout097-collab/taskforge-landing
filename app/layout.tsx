import "./globals.css";

export const metadata = {
  title: "TaskForge AI",
  description: "Фінансовий асистент у Telegram",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}