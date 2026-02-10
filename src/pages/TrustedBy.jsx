import { motion } from "framer-motion";
import Container from "../layouts/Container";
import Heading from "../components/Heading";

export default function TrustedBy() {
    const companies = [
        { name: "Google", color: "text-slate-700", logo: "https://cdn.simpleicons.org/google", logoColor: "text-orange-600" },
        { name: "Meta", color: "text-slate-700", logo: "https://cdn.simpleicons.org/meta", logoColor: "text-blue-600" },
        { name: "Amazon", color: "text-slate-700", logo: "GC.", logoColor: "text-purple-600" },
        { name: "Microsoft", color: "text-slate-700", logo: "IL.", logoColor: "text-green-600" },
        { name: "Netflix", color: "text-slate-700", logo: "MM.", logoColor: "text-pink-600" },
        { name: "Slack", color: "text-slate-700", logo: "MM.", logoColor: "text-pink-600" },
        { name: "Adobe", color: "text-slate-700", logo: "MM.", logoColor: "text-pink-600" },
    ];


    //     const companies = [
    //     { name: "Google", logo: "https://cdn.simpleicons.org/google/4285F4" },
    //     { name: "Meta", logo: "https://cdn.simpleicons.org/meta/0668E1" },
    //     { name: "Amazon", logo: "https://cdn.simpleicons.org/amazon/FF9900" },
    //     { name: "Microsoft", logo: "https://cdn.simpleicons.org/microsoft/5E5E5E" },
    //     { name: "Netflix", logo: "https://cdn.simpleicons.org/netflix/E50914" },
    //     { name: "Slack", logo: "https://cdn.simpleicons.org/slack/4A154B" },
    //     { name: "Adobe", logo: "https://cdn.simpleicons.org/adobe/FF0000" },
    // ];

    const doubledCompanies = [...companies, ...companies, ...companies];

    return (
        <Container containerClassNames="bg-white overflow-hidden">
            <Heading headingText="Trusted by marketing teams at" headingClassnames="mb-12" />
            <div className="relative flex overflow-hidden">
                <motion.div
                    className="flex whitespace-nowrap gap-16"
                    animate={{
                        x: ["0%", "-50%"], // Moves halfway because the list is doubled
                    }}
                    transition={{
                        ease: "linear",
                        duration: 40, // Adjust for speed
                        repeat: Infinity,
                    }}
                >
                    {doubledCompanies.map((company, index) => (
                        <div className="flex gap-4 items-center border-2 border-neutral-400 px-4 py-3 rounded-2xl">
                            <div
                                key={index}
                                className={`text-2xl font-semibold ${company.color} shrink-0`}
                            >   
                            <div className="w-8 h-8 overflow-hidden">
                                <img src={company.logo} alt="" />
                            </div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </Container>
    );
}