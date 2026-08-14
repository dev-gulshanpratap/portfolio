import { Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";

// Declaring Font //
const font = Outfit({ weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'], style: ['normal'], subsets: ['latin'], display: 'swap' });

// Exporting Index Metadata //
export const metadata = {
  title: { default: "Gulshan Pratap | Full-Stack Developer & Data Analyst", template: "%s - Gulshan Pratap" },
  description: "Portfolio of Gulshan Pratap — Master of Computer Applications (MCA) candidate at Lovely Professional University. Skilled in Full-Stack Web Development (React, Spring Boot, PHP, JavaScript), Data Science & ML (Python, Scikit-learn, Streamlit, Plotly), and IoT (ESP32).",
  applicationName: "Gulshan Pratap Portfolio",
  authors: [{ name: "Gulshan Pratap", url: "https://www.linkedin.com/in/dev-gulshanpratap/" }],
  generator: "Next.js",
  keywords: ["Gulshan Pratap", "Full Stack Developer", "Data Analyst", "Python", "Java", "Spring Boot", "React.js", "Streamlit", "Scikit-Learn", "Machine Learning", "IoT", "ESP32", "MySQL", "Varanasi", "Lovely Professional University", "Portfolio"],
  creator: "Gulshan Pratap",
  publisher: "Gulshan Pratap",
  referrer: "origin-when-cross-origin",
  formatDetection: { email: true, address: true, telephone: true },
  metadataBase: new URL("https://dev-gulshan-pratap.vercel.app"),

  // Open Graph
  openGraph: {
    title: "Gulshan Pratap | Full-Stack Developer & Data Analyst",
    description: "Portfolio of Gulshan Pratap — MCA candidate at Lovely Professional University. Skilled in Full-Stack Web Development, Data Science, and IoT.",
    url: "https://dev-gulshan-pratap.vercel.app",
    siteName: "Gulshan Pratap",
    images: [{ url: "/profile.jpg", width: 1200, height: 630, alt: "Gulshan Pratap - Full Stack Developer & Data Analyst" }],
    locale: "en_US",
    type: "website",
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Gulshan Pratap | Full-Stack Developer & Data Analyst",
    description: "Portfolio of Gulshan Pratap — MCA candidate at Lovely Professional University. Skilled in Full-Stack Web Development, Data Science, and IoT.",
    creator: "@dev_gulshanpratap",
    images: ["/profile.jpg"],
  },

  alternates: { canonical: "https://dev-gulshan-pratap.vercel.app", languages: { en: "https://dev-gulshan-pratap.vercel.app" } },

  category: "portfolio",
};

// Exporting Base Layout //
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`max-w-full min-w-full ${font.className} bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}