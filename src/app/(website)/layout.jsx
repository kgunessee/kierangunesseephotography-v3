import Navbar from "@/app/components/Navbar";

export default function WebsiteLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
