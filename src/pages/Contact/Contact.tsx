import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import ContactMe from "@/components/ContactMe/ContactMe";

export default function Contact() {
  return (
    <main className="flex min-h-[100dvh] flex-col bg-whi text-dar">
      <Header />
      <ContactMe standalone />
      <Footer />
    </main>
  );
}
