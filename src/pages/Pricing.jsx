import { motion } from "framer-motion";
import Container from "../layouts/Container";
import Heading from "../components/Heading";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      features: ["10 AI campaigns/month", "Basic analytics", "Email support"],
    },
    {
      name: "Pro",
      price: "$99",
      popular: true,
      features: ["50 AI campaigns/month", "Advanced analytics", "Priority support"],
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: ["Unlimited campaigns", "Dedicated account manager", "API access"],
    },
  ];
  return (
    <Container containerClassNames="bg-white">
      <Heading headingText="Simple Pricing" headingClassnames="mb-12" />
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className={`bg-white p-8 rounded-xl shadow-md ${plan.popular ? "border-2 border-blue-500" : ""}`}
          >
            {plan.popular && (
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold mb-4 inline-block">
                Popular
              </span>
            )}
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <p className="text-4xl font-bold mb-6">{plan.price}</p>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center">
                  <span className="mr-2">✓</span> {feature}
                </li>
              ))}
            </ul>
            <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-bold">
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </Container>

  )
}