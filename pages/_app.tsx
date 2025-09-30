import "@/styles/globals.css";
import "@/styles/navigation.css";
import "@/styles/aboutMe.css";
import "@/styles/projects.css";
import "@/styles/contactForm.css";
import "@/styles/footer.css";

import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
