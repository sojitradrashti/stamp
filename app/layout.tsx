import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Online Stamp Designer",
  description: "Create personalized stamps with live preview and seamless ordering.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        <meta name="author" content="Toenges GmbH" />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
        />
        <link rel="icon" href="/assets/og/og-image.svg" />
      </head>
      <body style={{ minHeight: "auto" }}>
        {/* <div className='flex justify-start gap-5 pt-6 mx-auto  lg:max-w-5xl xl:max-w-6xl md:max-w-3xl sm:px-3 px-3 md:px-4 lg:px-8 xl:px-8'>
          <Link href="/squareStamp">
            <button className='bg-blue-900 text-white rounded-[5px] py-2 px-2 cursor-pointer'>
              Square Stamp
            </button>
          </Link>
          <Link href="/roundedStamp">

            <button className='bg-blue-900 text-white rounded-[5px] py-2 px-2 cursor-pointer'>
              Round Stamp
            </button>
          </Link>
          <Link href="/ovalStamp">
            <button className='bg-blue-900 text-white rounded-[5px] py-2 px-2 cursor-pointer'>
              Oval Stamp
            </button>
          </Link>
        </div> */}
        {children}</body>
    </html>
  );
}
