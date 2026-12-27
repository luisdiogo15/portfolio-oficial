import { SiteLayout, siteMetadata } from "../components/SiteLayout";
export const metadata = siteMetadata("pt");

export default function PortugueseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteLayout language="pt">{children}</SiteLayout>;
}
