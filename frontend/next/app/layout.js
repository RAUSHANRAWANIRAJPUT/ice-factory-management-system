import './globals.css';

export const metadata = {
  title: 'Ice Factory Management',
  description: 'Ice factory operations management dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
