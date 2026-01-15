import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PlatformShowcase from "@/components/PlatformShowcase";
import TrustedBy from "@/components/TrustedBy";

import MarketingTeam from "@/components/MarketingTeam";
import ToolsSuite from "@/components/ToolsSuite";
import WebsiteBuilder from "@/components/WebsiteBuilder";
import EcommerceFeature from "@/components/EcommerceFeature";
import PaymentsFeature from "@/components/PaymentsFeature";
import CRMFeature from "@/components/CRMFeature";
import FormsFeature from "@/components/FormsFeature";
import EmailMarketingFeature from "@/components/EmailMarketingFeature";
import ListingsFeature from "@/components/ListingsFeature";
import ReputationFeature from "@/components/ReputationFeature";
import SocialMediaFeature from "@/components/SocialMediaFeature";
import ContentFeature from "@/components/ContentFeature";
import AdsFeature from "@/components/AdsFeature";
import IntelligenceFeature from "@/components/IntelligenceFeature";
import AiDiscovery from "@/components/AiDiscovery";
import IndustryShowcase from "@/components/IndustryShowcase";
import ManageGrow from "@/components/ManageGrow";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-white font-sans overflow-x-hidden pt-[72px] md:pt-[112px]">
            <Navbar />
            <Hero />
            <PlatformShowcase />
            <TrustedBy />
            <MarketingTeam />
            <ToolsSuite />
            <WebsiteBuilder />
            <EcommerceFeature />
            <PaymentsFeature />
            <CRMFeature />
            <FormsFeature />
            <EmailMarketingFeature />
            <ListingsFeature />
            <ReputationFeature />
            <SocialMediaFeature />
            <ContentFeature />
            <AdsFeature />
            <IntelligenceFeature />
            <AiDiscovery />
            <IndustryShowcase />
            <ManageGrow />
            <Footer />
        </main>
    );
}
