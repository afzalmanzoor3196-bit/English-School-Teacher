import { motion } from "motion/react";
import { MessageCircle, BookOpen, GraduationCap, Target, Users, Video, FileText } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: MessageCircle,
      title: "Spoken English",
      description: "Build confidence in everyday conversations, pronunciation, and fluency through interactive speaking practice.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: BookOpen,
      title: "Grammar Improvement",
      description: "Master English grammar rules with clear explanations, practical exercises, and real-world applications.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: GraduationCap,
      title: "School Support",
      description: "Help with homework, assignments, and understanding school curriculum to boost academic performance.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Target,
      title: "Exam Preparation",
      description: "Focused training for IELTS, TOEFL, Cambridge exams, and school tests with proven strategies.",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Users,
      title: "One-to-One Classes",
      description: "Personalized attention with lessons designed specifically for your goals and learning pace.",
      color: "from-rose-500 to-orange-500"
    },
    {
      icon: Video,
      title: "Online Lessons",
      description: "Convenient virtual classes from anywhere with flexible scheduling to fit your lifestyle.",
      color: "from-orange-500 to-amber-500"
    },
    {
      icon: FileText,
      title: "Homework Help",
      description: "Patient guidance through challenging assignments with step-by-step explanations.",
      color: "from-amber-500 to-yellow-500"
    },
    {
      icon: BookOpen,
      title: "Business English",
      description: "Professional communication skills for presentations, emails, meetings, and career advancement.",
      color: "from-teal-500 to-emerald-500"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Services I Offer</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive English learning solutions tailored to your specific needs and goals
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all h-full border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full"
                     style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />

                <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="text-blue-600 hover:text-blue-700 flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
