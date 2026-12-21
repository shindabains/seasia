import * as style from "../components/primitives/common";
import * as Icons from "../components/icons";
import Link from "next/link";
import Image from "next/image";
import Corevalue from "../components/Corevalue";
import InnerBanner from "../components/InnerBanner";
import FeatureList from "../components/FeatureList";
import FlexiCard from "../components/FlexiCard";
import ProvedChips from "../components/ProvedChips";
import TrustedExcellence from "../components/TrustedExcellence";
import Process from '../components/Process';
import FAQAccordion from "../components/FAQAccordion";
import EveryNeed from "../components/EveryNeed";
import Keyhighlight from "../components/Keyhighlight";
import WhatTheySay from "../components/WhatTheySay";
import InsightsResources from "../components/InsightsResources";
// export const metadata = {
//     title: "Document Intelligence Services | AI Document Processing ",
//     description: "Seasia’s Document Intelligence Service uses Azure AI to extract, classify, and validate data, streamlining document processing for smarter operations.",
// };
import AOSWrapper from "../components/AOSWrapper";
import TechStackSection from "../components/TechStackSection";

import {
    chipsData,
    stepsData,
    offerings,
    keyHighlight,
    faqs,
    needsData,
    corevalue,
} from "../data/intelligent-document"

export default function ArtificialIntelligenceConsulting() {
    const techStackDocumentProcessData = [
        {
            category: "OCR & Computer Vision Engines",
            items: [
                { name: "Tesseract-X", icon: "/images/icons/tesseract.svg" },
                { name: "", icon: "/images/icons/aws.svg" },
                { name: "Textract", icon: "/images/icons/textract.svg" },
                { name: "Google Vision", icon: "/images/icons/googleVision.svg" },
                { name: "Azure Form Recognizer", icon: "/images/icons/azureFormRecognizer.svg" },
            ],
        },
        {
            category: "NLP & AI for Document Analysis",
            items: [
                { name: "", icon: "/images/icons/spacy.svg" },
                { name: "Hugging Face", icon: "/images/icons/hugFace.svg" },
                { name: "Transformers", icon: "/images/icons/transformer.svg" },
                { name: "Custom GPT-powered generative QA", icon: "/images/icons/openAi.svg" },
            ],
        },
        {
            category: "Intelligent Document Scanning",
            items: [
                { name: "Mobile SDKs with auto-crop", icon: "/images/icons/mobileSdk.svg" },
                { name: "de-skew", icon: "/images/icons/deSkew.svg" },
                { name: "glare removal", icon: "/images/icons/glareRemoval.svg" },
            ],
        },
        {
            category: "Smart Document Recognition Platforms",
            items: [
                { name: "Open-source RAG stacks", icon: "/images/icons/openStack.svg" },
                { name: "LangChain", icon: "/images/icons/langChain.svg" },
                { name: "proprietary vector DBs", icon: "/images/icons/proprietarydbs.svg" },
            ],
        },
        {
            category: "Custom Industry Models",
            items: [
                { name: "Pre-trained on invoices", icon: "/images/icons/pretrained-invoice.svg" },
                { name: "lab reports", icon: "/images/icons/labReport.svg" },
                { name: "KYC", icon: "/images/icons/kyc.svg" },
                { name: "insurance claims", icon: "/images/icons/insurance.svg" },
                { name: "mortgage packets", icon: "/images/icons/mortgage.svg" },
            ],
        },
        {
            category: "End-to-End IDP Platform",
            items: [
                { name: "Dashboard", icon: "/images/icons/dashboard.svg" },
                { name: "annotation studio", icon: "/images/icons/annotation.svg" },
                { name: "continuous-learning feedback loop ", icon: "/images/icons/continousLearning.svg" },
            ],
        },
    ];
    return (
        <main>

            <section className={style.bannerBack.base}>
                <div className="container mx-auto h-full flex items-center">
                    <InnerBanner
                        highlight=""
                        title={
                            <>Transform Your Business <br />with
                                <span className="text-primary"> Intelligent </span>
                                Document <span className="text-primary"> Processing </span>  Services
                            </>
                        }
                        description="Unlock unstructured data, automate end-to-end workflows, and accelerate decision-making with our AI-powered document intelligence services. Equip yourself with a future-ready blend of OCR, NLP, and computer vision that turns every page into actionable insight."
                        buttonText="Explore Document AI Solutions"
                        buttonIcon={<Icons.BtnArrowBlue />}
                        redirectTo="/contact"
                    />
                </div>
            </section>


            <section className=" bg-[url('/images/glimpse.webp')] bg-no-repeat bg-position">
                <div className="container mx-auto">
                    <TrustedExcellence
                        title={"Trusted Excellence"}
                        items={[
                            "25+ Years of AI & Enterprise Software Excellence",
                            "500+ Global Clients",
                            "ISO 27001-Certified Security",

                        ]}
                    />
                </div>
            </section>


            <section className="bg-[url('/images/scrollbg.webp')] bg-no-repeat bg-cover bg-fixed py-20">
                <div className="container mx-auto">
                    <div className=" backdrop-blur-lg shadow-2xl bg-black/10 px-3 2xl:p-20">
                        <h2 className="text-center text-white">
                            Why Document Intelligence?
                        </h2>
                        <p className="text-center text-white sm:w-[70%] sm:mx-auto mt-2" >Document Intelligence combines advanced AI for document analysis, deep-learning-based OCR, and natural-language understanding to capture, classify, and enrich data hidden inside contracts, invoices, forms, and other unstructured files. Unlike legacy OCR, DI produces structured, context-rich insights ready for downstream systems
                            <br></br>
                            <br></br>
                            <span className="font-bold mt-3">Key Benefits:</span></p>
                        <div className={`${style.grid.base} mt-1 xl:mt-10 legacy`}>
                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            {" "}
                                            High-accuracy data extraction (99 %+ on structured docs).
                                        </>
                                    }
                                    icon={<Icons.Bullseye />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        <>
                                            Real-time insights from emails, PDFs, scans, and handwritten notes.
                                        </>
                                    }
                                    icon={<Icons.BuiltIn />}
                                />
                            </div>

                            <div className={`${style.grid.span(4)} text-white legacy-item border-b border-[#434343]`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Domain-trained AI for finance, healthcare, insurance, and legal documents."
                                    }
                                    icon={<Icons.Domain />}
                                />
                            </div>

                            <div className={`${style.grid.span(6)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Built-in compliance (HIPAA, PCI-DSS, GDPR, SOX)."
                                    }
                                    icon={<Icons.BuiltIn />}
                                />
                            </div>
                            <div className={`${style.grid.span(6)} text-white legacy-item`}>
                                <FlexiCard
                                    title={""}
                                    description={
                                        "Scalable cloud/native deployment with zero-trust security."
                                    }
                                    icon={<Icons.NativeScalable />}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="container mx-auto backdrop-blur-lg bg-white/10 py-4 offering-sec my-[80px] relative overflow-visible" style={{ boxShadow: '0px 4px 14px 0px #0000000A' }}>

                <div className="relative z-10">
                    <h2 className="sm:text-center mt-8 px-3 2xl:p-0">Our Document Intelligence Services</h2>
                    <div
                        className={`${style.grid.base}  items-start mt-10 offerings-custom 2xl:px-16`}
                        style={{ gap: "0" }}
                    >
                        {offerings.map((offering, index) => {
                            const IconComponent = Icons[offering.iconName];
                            return (
                                <div
                                    className={`${style.grid.span(4)} items`}
                                    key={offering.id}
                                >
                                    <FlexiCard
                                        title={offering.title}
                                        description={offering.description}
                                        icon={<IconComponent />}
                                        iconPosition="left"
                                    >

                                    </FlexiCard>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="text-center  my-15">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Build Your Strategy
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

            <AOSWrapper>
                <TechStackSection title='Tools, Technologies & Frameworks We Leverage' techStackData={techStackDocumentProcessData} />
            </AOSWrapper>

            <section>
                <div className="container mx-auto text-center">
                    <div className="text-center mt-12">
                        <Link className="btn btn-lg bg-white  btn-outline  " href={"/contact"}>
                            {" "}
                            Discover AI Tools
                            <Icons.BtnArrowBlue className={"ms-6"} />
                        </Link>
                    </div>
                </div>
            </section>

            <div className={style.spacer.base}></div>

            <section className="bg-[#1B1B1B] 2xl:bg-[url('/images/darkknight.webp')] bg-no-repeat bg-cover bg-fixed py-20 px-3 ">
                <div className="container mx-auto">
                    <div
                        className={`${style.grid.base} ${chipsData.length > 3 ? "items-start" : "items-center"
                            }`}
                    >
                        <div className={`${style.grid.span(5)} text-white   self-stretch`}>
                            <div className="sticky top-[200px]">
                                <h2>   AI Document Intelligence Across Industries</h2>

                                <Link
                                    className="btn btn-lg mt-10 bg-white btn-outline text-[#2C2C2C]"
                                    href="/industries"
                                >
                                    See all Industries
                                    <Icons.BtnArrowBlue className="ms-2" />
                                </Link>

                            </div>

                        </div>
                        <div className={`${style.grid.span(7)} text-white `}>
                            <ProvedChips data={chipsData} />
                        </div>
                    </div>
                </div>
            </section>


            <section className="py-16 px-3 2xl:px-0">
                <div className="container mx-auto items-center relative">
                    <h2 className="font-bold text-center">
                        Real-World Results with Document Intelligence
                    </h2>

                    <div className="mt-4">
                        <div
                            className={`
          grid gap-6
          ${corevalue.length === 4 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"}
        `}
                        >
                            {corevalue.map((item, index) => (
                                <Corevalue isTwoCards={true} key={index} {...item} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat  bg-cover bg-fixed py-16">
                <Process
                    title="Our Delivery Process"
                    steps={stepsData}
                />
            </section>





            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover py-20 px-3 2xl:px-0">
                <EveryNeed
                    title="Engagement Models for Every Need"
                    items={needsData}
                />
                <div className="text-center mt-12">
                    <Link className="btn btn-lg bg-white btn-outline" href="/contact">
                        Book a AI Consult
                        <Icons.BtnArrowBlue className="ms-2" />
                    </Link>
                </div>
            </section>
            <section className="cotainer mx-auto ">
                <WhatTheySay />
            </section>
            <section className="container mx-auto ">
                <InsightsResources />
            </section>

            <section className="bg-[url('/images/faqBack.webp')] bg-no-repeat bg-cover   py-20 px-3 2xl:px-0">
                <div className="container mx-auto">
                    <h2 className="text-center mb-6">Frequently asked questions</h2>

                    <FAQAccordion faqs={faqs} accordionName="my-accordion-3" />
                </div>
            </section>

            <section className="bg-[url('/images/bg-white.webp')] bg-no-repeat bg-cover bg-fixed py-16 px-3 2xl:px-0">
                <h2 className="text-center text-dark">Unlock the Power of <span className="text-primary mx-2">Document Intelligence</span>Today</h2>
                <p className="mt-5 mb-5 w-full 2xl:w-[60%] mx-auto text-center">
                    Partner with Seasia Infotech to digitize, automate, and intelligently analyze every document with our award-winning AI document processing solutions. From smart document recognition to cost-effective document intelligence services for SMEs, we deliver measurable ROI, fast!
                </p>
                <div className="text-center  mt-5">
                    <Link href="/contact" className="btn bg-white  btn-outline">
                        Contact Our Experts{" "}
                        <span className="text-primary">
                            <Icons.BtnArrow />
                        </span>
                    </Link>
                </div>
            </section>

        </main>
    );
}
