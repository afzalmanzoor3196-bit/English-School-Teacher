import { motion } from "motion/react";
import { MessageSquare, Mic, Sparkles } from "lucide-react";

export function SpeakingPractice() {
  return (
    <section className="py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-sm text-white">AI-Powered Learning</span>
            </div>

            <h2 className="text-4xl md:text-5xl text-white mb-6">
              Practice Real English Speaking
            </h2>

            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Improve your conversational skills with our AI-powered speaking assistant. Practice anytime, anywhere, and get instant feedback on your pronunciation and fluency.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: MessageSquare, title: "Natural Conversations", desc: "Chat about any topic" },
                { icon: Mic, title: "Voice Recognition", desc: "Real-time feedback" },
                { icon: Sparkles, title: "Smart AI", desc: "Adapts to your level" }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white text-lg mb-2">{feature.title}</h3>
                  <p className="text-white/80 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-white text-purple-600 rounded-2xl shadow-2xl hover:shadow-3xl transition-all text-lg inline-flex items-center gap-3"
            >
              <Mic className="w-6 h-6" />
              Start Speaking Practice
            </motion.button>

            <p className="text-white/70 text-sm mt-6">
              Free to try • No credit card required
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
