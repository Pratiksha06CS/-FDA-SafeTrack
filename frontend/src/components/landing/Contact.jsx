import { Mail, MessageSquare, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-secondary font-semibold text-sm uppercase tracking-widest">
            Get In Touch
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-primary">
            Contact Us
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Have questions, suggestions or feedback about FDA-SafeTrack?
            We would love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-12">

          {/* Contact Information */}
          <div className="bg-primary text-white rounded-2xl p-8 lg:p-10">

            <h3 className="text-2xl font-bold">
              Let's Connect
            </h3>

            <p className="mt-4 text-blue-100 leading-relaxed">
              Connect with the FDA-SafeTrack project team to learn
              more about our platform, share suggestions or provide
              valuable feedback.
            </p>

            <div className="mt-8 space-y-8">

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl">
                  <Mail size={24} />
                </div>

                <div>
                  <h4 className="font-semibold">Email Us</h4>
                  <p className="text-blue-100 text-sm mt-1">
                    Project contact email coming soon
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-xl">
                  <MessageSquare size={24} />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Feedback & Suggestions
                  </h4>
                  <p className="text-blue-100 text-sm mt-1">
                    Help us improve the FDA-SafeTrack platform.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10 pt-6 border-t border-white/20">
              <p className="text-green-300 font-semibold">
                Together, we can build a safer food ecosystem.
              </p>
            </div>

          </div>

          {/* Contact Form */}
          <form
            onSubmit={(event) => event.preventDefault()}
            className="bg-background rounded-2xl p-8 border border-gray-100"
          >

            <h3 className="text-2xl font-bold text-primary mb-6">
              Send a Message
            </h3>

            <div className="space-y-5">

              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Enter subject"
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Write your message here..."
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-secondary resize-none"
                />
              </div>

              <button
                type="submit"
                disabled
                className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send size={18} />
                Send Message
              </button>

              <p className="text-sm text-gray-500 text-center">
                Message submission will be available soon.
              </p>

            </div>
          </form>

        </div>
      </div>
    </section>
  );
}