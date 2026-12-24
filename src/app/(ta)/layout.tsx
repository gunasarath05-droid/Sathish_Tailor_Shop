import Shell, { metadataFor } from "@/components/Shell";

export { viewport } from "@/components/Shell";
export const metadata = metadataFor("ta");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ta">{children}</Shell>;
}
