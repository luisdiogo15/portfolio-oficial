import { SiteLayout, siteMetadata } from "../components/SiteLayout";
export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteLayout language="en">{children}</SiteLayout>;
}
