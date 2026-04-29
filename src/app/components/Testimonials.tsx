import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Student, Age 15",
      image: "SJ",
      rating: 5,
      text: "My English grades improved from C to A in just 3 months! The lessons are fun and easy to understand. I finally feel confident speaking in class."
    },
    {
      name: "Michael Chen",
      role: "Parent",
      image: "MC",
      rating: 5,
      text: "Outstanding teacher! My daughter's confidence has grown tremendously. The personalized attention and flexible scheduling make learning convenient and effective."
    },
    {
      name: "Emma Rodriguez",
      role: "Student, Age 12",
      image: "ER",
      rating: 5,
      text: "I used to be scared of English grammar, but now it's my favorite subject! The exercises are interactive and the explanations are crystal clear."
    },
    {
      name: "David Thompson",
      role: "Parent",
      image: "DT",
      rating: 5,
      text: "Best investment in my son's education. He passed his IELTS exam with a 7.5 score! Professional, patient, and incredibly knowledgeable."
    },
    {
      name: "Aisha Patel",
      role: "Student, Age 14",
      image: "AP",
      rating: 5,
      text: "Learning English online was easier than I thought! The lessons are well-structured, and I love the speaking practice sessions. Highly recommend!"
    },
    {
      name: "James Wilson",
      role: "Parent",
      image: "JW",
      rating: 5,
      text: "My daughter went from struggling with basic sentences to writing beautiful essays. The progress tracking helps us see real results every week."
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
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">What Students & Parents Say</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real feedback from students who transformed their English skills
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative"
            >
              <div className="absolute -top-3 -left-3 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                <Quote className="w-6 h-6 text-white" />
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-lg">
                  {testimonial.image}
                </div>
                <div>
                  <div className="text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed">"{testimonial.text}"</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-8 bg-white rounded-2xl px-8 py-6 shadow-lg">
            <div>
              <div className="text-4xl text-gray-900">4.9/5</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-gray-300" />
            <div>
              <div className="text-4xl text-gray-900">500+</div>
              <div className="text-sm text-gray-600">Happy Students</div>
            </div>
            <div className="w-px h-12 bg-gray-300" />
            <div>
              <div className="text-4xl text-gray-900">98%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
