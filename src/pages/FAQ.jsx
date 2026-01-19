import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaArrowRight, FaChevronDown, FaChevronUp } from "react-icons/fa";
import Container from "../layouts/Container";
import Heading from "../components/Heading";
import SubPara from "../components/SubPara";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "How long does it take to see results?",
            answer: "Most customers see improved campaign performance within 7-14 days. Our AI starts optimizing immediately after connecting your ad accounts."
        },
        {
            question: "Is there a free trial?",
            answer: "Yes! We offer a 14-day free trial with full access to all Pro features. No credit card required to start."
        },
        {
            question: "Which platforms do you support?",
            answer: "We support Facebook Ads, Google Ads, Instagram, LinkedIn, TikTok, and Twitter. We're constantly adding new platforms."
        },
        {
            question: "Can I cancel anytime?",
            answer: "Absolutely. You can cancel your subscription at any time from your account settings. No hidden fees or contracts."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <Container containerClassNames="bg-gray-50">
            <Heading headingText="Frequently Asked Questions" headingClassnames="mb-12" />
            <motion.div layout className="space-y-4">
                {faqs.map((faq, index) => (
                    <motion.div
                        layout
                        key={index}
                        className="bg-white rounded-xl shadow-md overflow-hidden"
                    >
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                        >
                            <h3 className="text-lg font-bold">{faq.question}</h3>
                            {openIndex === index ? (
                                <FaChevronUp className="text-blue-500" />
                            ) : (
                                <FaChevronDown className="text-gray-400" />
                            )}
                        </button>
                        <AnimatePresence initial={false}>
                            {openIndex === index && (
                                <motion.div
                                    layout
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="overflow-hidden"
                                >
                                    <div className="px-6 pb-6 text-gray-600">
                                        {faq.answer}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </motion.div>
            <SubPara subParaText="Still have questions" subParaClasses="mb-4 mt-12" />
            <button className="text-blue-600 font-bold hover:underline w-full group">
                Contact our support team <FaArrowRight className="inline-flex group-hover:translate-x-1 transition duration-200" />
            </button>
        </Container>

    );
}