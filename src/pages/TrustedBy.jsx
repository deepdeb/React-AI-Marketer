import { motion } from "framer-motion";
import Container from "../layouts/Container";
import Heading from "../components/Heading";

export default function TrustedBy() {
    const companies = [
        { name: "Aether", color: "from-sky-500 to-cyan-400", logo: "A" },
        { name: "Nebula", color: "from-fuchsia-500 to-violet-600", logo: "N" },
        { name: "Vertex", color: "from-amber-500 to-rose-600", logo: "V" },
        { name: "Echo", color: "from-emerald-400 to-lime-500", logo: "E" },
        { name: "Orbit", color: "from-indigo-500 to-blue-400", logo: "O" },
        { name: "Sync", color: "from-pink-500 to-orange-400", logo: "S" },
        { name: "Flux", color: "from-emerald-400 to-lime-500", logo: "F" },
    ];

    const tripledompanies = [...companies, ...companies, ...companies];

    return (
        <Container containerClassNames="bg-white overflow-hidden">
            <Heading headingText="Trusted by marketing teams at" headingClassnames="mb-12" />
            <div className="flex overflow-hidden">
                <motion.div
                    className="flex gap-16"
                    animate={{
                        x: ["0%", "-50%"], // Moves halfway because the list is doubled
                    }}
                    transition={{
                        ease: "linear",
                        duration: 40, // Adjust for speed
                        repeat: Infinity,
                    }}
                >
                    {tripledompanies.map((company, index) => (
                        <div key={index} className="flex gap-4 items-center border-2 border-neutral-400 px-4 py-3 rounded-2xl">
                            <div
                                className={`text-2xl font-semibold ${company.color} flex items-center gap-2`}
                            >
                                <span className={`font-extrabold tracking-wide uppercase bg-linear-to-r ${company.color} bg-clip-text text-transparent`}>{company.logo}</span>
                                <span>{company.name}</span>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </Container>
    );
}