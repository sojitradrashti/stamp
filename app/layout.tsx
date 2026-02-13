import "./globals.css";

export const metadata = {
  title: "Wooden Stamp Designer",
  description: "Create your own stamp",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="author" content="Toenges GmbH" />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta
          name="google-site-verification"
          content="_v-FhxlFi5MDBST-5QMgN1fXiRhvVL-rM9dV1_IIXIY"
        />
      </head>
      <body style={{ minHeight: "auto" }}>{children}</body>
    </html>
  );
}
