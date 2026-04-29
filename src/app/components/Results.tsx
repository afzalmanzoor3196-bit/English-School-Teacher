import { motion } from "motion/react";
import { Users, TrendingUp, Award, Clock } from "lucide-react";

export function Results() {
  const achievements = [
    {
      icon: Users,
      number: "500+",
      label: "Students Taught",
      description: "From beginners to advanced learners",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: TrendingUp,
      number: "98%",
      label: "Success Rate",
      description: "Students achieve their goals",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: Award,
      number: "95%",
      label: "Exam Pass Rate",
      description: "Students pass on first attempt",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Clock,
      number: "10+",
      label: "Years Experience",
      description: "Teaching English professionally",
      color: "from-pink-500 to-rose-500"
    }
  ];

  const stories = [
    {
      name: "Lisa M.",
      achievement: "IELTS 7.5",
      story: "From struggling with basic conversations to scoring 7.5 on IELTS in 6 months"
    },
    {
      name: "Tom K.",
      achievement: "Grade A",
      story: "Improved school English grade from D to A in one semester"
    },
    {
      name: "Nina S.",
      achievement: "Career Success",
      story: "Landed dream job after mastering business English skills"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">Proven Results & Achievements</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Numbers that speak for themselves and stories that inspire
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 text-center h-full">
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl"
                     style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />

                <div className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>

                <div className="text-5xl text-gray-900 mb-2">{achievement.number}</div>
                <div className="text-lg text-gray-900 mb-2">{achievement.label}</div>
                <p className="text-sm text-gray-600">{achievement.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <h3 className="text-3xl text-gray-900 text-center mb-8">Success Stories</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {stories.map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-gray-900">{story.name}</div>
                    <div className="text-sm text-blue-600">{story.achievement}</div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{story.story}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
