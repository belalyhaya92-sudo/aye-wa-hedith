import "@/styles/globals.css";
import Head from "next/head";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="google-site-verification" content="aYhJw8voy8YhZW9eQoXmDU3YM86matn3GyATMDLmYjU" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
