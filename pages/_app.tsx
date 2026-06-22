import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Geist, Geist_Mono } from "next/font/google";
import { HorizontalSplitBoxTransition } from "@/components/HorizontalSplitBoxTransition";
import { TransitionLink } from "@/components/TransitionLink";
import { routes } from "@/config/routes";
import Head from "next/head";
import { VerticalSplitBoxTransition } from "@/components/VerticalSplitBoxTransition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Mindory Transition Demo</title>
        <meta
          name="description"
          content="A reusable Pages Router page transition demo without Framer."
        />
      </Head>
      <div
        className={`${geistSans.variable} ${geistMono.variable} font-sans h-full`}
      >
        <header className="header">
          {routes.map((route) => (
            <TransitionLink key={route.href} href={route.href}>
              {route.label}
            </TransitionLink>
          ))}
        </header>

        {/* 
          To change the page transition, swap the wrapper below.
          All transitions support direction="up" | "down" | "left" | "right":

          1. <SlideTransition direction="up">
          2. <StairsTransition direction="left">
          3. <SplitTransition direction="up">
          4. <CurveTransition direction="up">
          5. <SplitStairsTransition>
          6. <HorizontalSplitStairsTransition>
          7. <VerticalSplitStairsTransition>
          8. <HorizontalSplitBoxTransition>
          9. <VerticalSplitBoxTransition>
        */}
        <VerticalSplitBoxTransition>
          <Component {...pageProps} />
        </VerticalSplitBoxTransition>
      </div>
    </>
  );
}
