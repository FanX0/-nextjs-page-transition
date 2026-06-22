import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" className="h-full">
      <Head />
      <body className="antialiased min-h-full text-black">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
