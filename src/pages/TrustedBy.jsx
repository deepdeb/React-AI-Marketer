import { motion } from "framer-motion";
import Container from "../layouts/Container";
import Heading from "../components/Heading";

export default function TrustedBy() {
    const companies = [
        { name: "TechCorp", color: "text-blue-600" },
        { name: "StartupX", color: "text-purple-600" },
        { name: "GrowthCo", color: "text-green-600" },
        { name: "InnovateLabs", color: "text-pink-600" },
        { name: "MarketMasters", color: "text-orange-600" },
    ];

    return (
        <Container containerClassNames="bg-white">
            <Heading headingText="Trusted by marketing teams at" headingClassnames="mb-12" />
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
                {companies.map((company, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className={`text-2xl font-bold ${company.color}`}
                    >
                        {company.name}
                    </motion.div>
                ))}
            </div>
        </Container>
    );
}