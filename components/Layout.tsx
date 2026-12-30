import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";

type Props = {
  children: React.ReactNode;
  title?: string;
  description?: string;
};

export default function Layout({ children, title, description }: Props) {
  const pageTitle = title ? `${title} | أكاديمية آية وحديث` : "أكاديمية آية وحديث — حصص قرآن أونلاين فردية";
  const desc =
    description ||
    "حصص فردية أونلاين لتعلم القرآن الكريم حفظًا وتجويدًا مع معلمين مؤهلين ومتابعة دقيقة.";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={desc} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="google-site-verification" content="aYhJw8voy8YhZW9eQoXmDU3YM86matn3GyATMDLmYjU" />
      </Head>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
