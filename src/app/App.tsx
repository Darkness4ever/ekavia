import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import { Providers } from "./providers";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { MobileActionBar } from "../components/layout/MobileActionBar";
import { ScrollToTop } from "../components/common/ScrollToTop";
import { AppRoutes } from "./router";
import { EnquiryModal } from "../features/enquiry/EnquiryModal";
import { ErrorBoundary } from "../components/common/ErrorBoundary";

export default function App() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const openEnquiry = () => setEnquiryOpen(true);

  return (
    <Providers>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-background text-charcoal">
          <Header onEnquire={openEnquiry} />
          <main className="pb-28 pt-20 md:pb-12">
            <ErrorBoundary>
              <AppRoutes onEnquire={openEnquiry} />
            </ErrorBoundary>
          </main>
          <Footer onEnquire={openEnquiry} />
          <MobileActionBar onEnquire={openEnquiry} />
        </div>
        <EnquiryModal open={enquiryOpen} onOpenChange={setEnquiryOpen} />
      </BrowserRouter>
    </Providers>
  );
}
