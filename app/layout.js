import "./globals.css";

export const metadata = {
  title: "CampRide Admin Portal",
  description: "Ride-sharing administration portal for Metropolitan University, Sylhet"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
