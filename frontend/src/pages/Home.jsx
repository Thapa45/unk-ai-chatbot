import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Users, 
  Trophy, 
  MapPin, 
  BookOpen, 
  DollarSign, 
  Clock, 
  Heart,
  Building2,
  Laptop,
  Palette,
  Dumbbell,
  ArrowRight,
  Play,
  Star
} from 'lucide-react';

const Home = () => {
  const stats = [
    { icon: Users, value: '7,000+', label: 'Students Enrolled', color: 'bg-unk-blue' },
    { icon: GraduationCap, value: '81', label: 'Undergraduate Majors', color: 'bg-unk-gold' },
    { icon: BookOpen, value: '32', label: 'Graduate Programs', color: 'bg-unk-blue' },
    { icon: Trophy, value: '90%', label: 'Receive Financial Aid', color: 'bg-unk-gold' },
  ];

  const colleges = [
    {
      name: 'College of Arts & Sciences',
      icon: BookOpen,
      description: 'Explore humanities, social sciences, and natural sciences with hands-on learning opportunities.',
      programs: ['Biology', 'Psychology', 'English', 'History', 'Mathematics', 'Political Science'],
      link: '/academics'
    },
    {
      name: 'College of Business & Technology',
      icon: Laptop,
      description: 'Prepare for leadership roles with AACSB-accredited programs and real-world experience.',
      programs: ['Business Administration', 'Accounting', 'Management', 'Marketing', 'Computer Science'],
      link: '/academics'
    },
    {
      name: 'College of Education',
      icon: GraduationCap,
      description: 'Become a transformative educator with field experience starting in your first year.',
      programs: ['Early Childhood Education', 'Elementary Education', 'Secondary Education', 'Special Education'],
      link: '/academics'
    },
    {
      name: 'College of Fine Arts & Humanities',
      icon: Palette,
      description: 'Develop your creative potential through performance, studio art, and communication studies.',
      programs: ['Music', 'Theatre', 'Art & Design', 'Communication', 'Journalism'],
      link: '/academics'
    }
  ];

  const reasons = [
    {
      icon: DollarSign,
      title: 'Affordable Excellence',
      description: 'UNK offers one of the best values in higher education. With an average freshman scholarship of $12,696 and 90.3% of students receiving aid, quality education is within reach.',
      stat: '$12,696',
      statLabel: 'Avg. Freshman Scholarship'
    },
    {
      icon: Users,
      title: 'Personal Attention',
      description: 'Our 19:1 student-to-faculty ratio means you\'re not just a number. Professors know your name, mentor your research, and write personalized recommendation letters.',
      stat: '19:1',
      statLabel: 'Student-Faculty Ratio'
    },
    {
      icon: MapPin,
      title: 'Safe Community',
      description: 'Kearney is consistently ranked among Nebraska\'s safest cities. Our campus has 24/7 Public Safety, blue light emergency phones, and free safety escort services.',
      stat: '33,000',
      statLabel: 'City Population'
    },
    {
      icon: Heart,
      title: 'Supportive Culture',
      description: 'From free tutoring to mental health services, we\'re invested in your success. 85% of students graduate within 6 years, above the national average.',
      stat: '85%',
      statLabel: 'Graduation Rate'
    }
  ];

  const events = [
    {
      title: 'Fall Open House',
      date: 'October 15, 2024',
      time: '9:00 AM - 2:00 PM',
      description: 'Tour campus, meet faculty, and learn about scholarships. Lunch included!'
    },
    {
      title: 'Basketball Season Opener',
      date: 'November 8, 2024',
      time: '7:00 PM',
      description: 'Lopers take on Nebraska-Kearney at the Health & Sports Center.'
    },
    {
      title: 'Research Symposium',
      date: 'November 20, 2024',
      time: '1:00 PM - 5:00 PM',
      description: 'Undergraduate students present research projects across all disciplines.'
    }
  ];

  const testimonials = [
    {
      quote: "UNK gave me the confidence and skills to pursue my dream of becoming a teacher. The faculty truly care about your success.",
      author: "Sarah M.",
      role: "Education '23, Now Teaching at Lincoln Public Schools",
      image: "👩🏫"
    },
    {
      quote: "The business program prepared me for my career better than I expected. I had three job offers before graduation.",
      author: "Michael T.",
      role: "Business Administration '22, Financial Analyst",
      image: "👨‍💼"
    },
    {
      quote: "As a first-generation college student, UNK's support services made all the difference. I never felt alone here.",
      author: "Jessica R.",
      role: "Psychology '24, Graduate Student",
      image: "👩‍🎓"
    }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-unk-blue via-unk-blue-light to-unk-blue text-white py-24 md:py-36 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-unk-gold/20 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-unk-gold/10 rounded-full blur-2xl animate-pulse-slow" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-block px-4 py-2 bg-unk-gold/20 backdrop-blur-sm rounded-full mb-6 border border-unk-gold/30">
              <span className="text-unk-gold font-medium text-sm">🎓 Where the World Comes to Learn</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              Your Future Starts<br />
              <span className="text-unk-gold">At UNK</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              Discover affordable excellence at the University of Nebraska at Kearney. 
              Join 7,000+ students pursuing their dreams in a supportive community 
              where you're more than just a number.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              
              <Link
                to="/map"
                className="group bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all text-center flex items-center justify-center gap-2"
              >
                <Play size={20} />
                Virtual Tour
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Star className="text-unk-gold" size={16} />
                <span>Top 10 Midwest Regional University</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-unk-gold" size={16} />
                <span>Best Value College</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="text-unk-gold" size={16} />
                <span>HLC Accredited Since 1913</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB"/>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 -mt-20 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${stat.color} text-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow`}
              >
                <stat.icon className="w-10 h-10 mb-3 opacity-80" />
                <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why UNK Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              Why Choose UNK?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're more than a university—we're a community invested in your success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gray-50 rounded-2xl p-8 hover:bg-unk-blue hover:text-white transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-unk-gold rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 transition-colors">
                    <reason.icon className="w-7 h-7 text-unk-blue group-hover:text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-unk-blue mb-3 group-hover:text-white">
                      {reason.title}
                    </h3>
                    <p className="text-gray-600 group-hover:text-gray-200 leading-relaxed">
                      {reason.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-200 group-hover:border-white/20">
                      <div className="text-2xl font-bold text-unk-gold group-hover:text-unk-gold">
                        {reason.stat}
                      </div>
                      <div className="text-sm text-gray-500 group-hover:text-gray-300">
                        {reason.statLabel}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Colleges Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              Our Colleges
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our four colleges offering 81+ undergraduate majors and 32 graduate programs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {colleges.map((college, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-unk-blue rounded-xl flex items-center justify-center">
                    <college.icon className="w-6 h-6 text-unk-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-unk-blue">{college.name}</h3>
                </div>
                <p className="text-gray-600 mb-4">{college.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {college.programs.slice(0, 4).map((program, i) => (
                    <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                      {program}
                    </span>
                  ))}
                  {college.programs.length > 4 && (
                    <span className="px-3 py-1 bg-unk-blue/10 text-unk-blue text-sm rounded-full font-medium">
                      +{college.programs.length - 4} more
                    </span>
                  )}
                </div>
                <Link
                  to={college.link}
                  className="inline-flex items-center gap-2 text-unk-blue font-semibold hover:text-unk-gold transition-colors"
                >
                  Explore Programs <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 bg-unk-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-unk-blue-light transition-colors"
            >
              View All Programs <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Student Life Section */}
      <section className="py-20 bg-unk-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Life Beyond the Classroom
              </h2>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                At UNK, your education extends far beyond lectures. Join 100+ student organizations, 
                compete in NCAA Division II athletics, engage in undergraduate research, or volunteer 
                in the Kearney community.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <Building2 className="text-unk-gold" size={24} />
                  <span className="font-medium">100+ Student Orgs</span>
                </div>
                <div className="flex items-center gap-3">
                  <Dumbbell className="text-unk-gold" size={24} />
                  <span className="font-medium">NCAA Division II</span>
                </div>
                <div className="flex items-center gap-3">
                  <Laptop className="text-unk-gold" size={24} />
                  <span className="font-medium">Research Opportunities</span>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="text-unk-gold" size={24} />
                  <span className="font-medium">Community Service</span>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-unk-gold text-unk-blue px-8 py-4 rounded-xl font-bold hover:bg-unk-gold-light transition-colors"
              >
                Discover Campus Life <ArrowRight size={20} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 h-40 flex items-center justify-center">
                  <span className="text-4xl">🎭</span>
                </div>
                <div className="bg-unk-gold/20 backdrop-blur-sm rounded-2xl p-6 h-56 flex items-center justify-center">
                  <span className="text-4xl">🏈</span>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-unk-gold/20 backdrop-blur-sm rounded-2xl p-6 h-56 flex items-center justify-center">
                  <span className="text-4xl">🎓</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 h-40 flex items-center justify-center">
                  <span className="text-4xl">🎨</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              Student Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from Lopers who found their path at UNK.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 relative"
              >
                <div className="text-unk-gold text-4xl mb-4">"</div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-unk-blue rounded-full flex items-center justify-center text-2xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-bold text-unk-blue">{testimonial.author}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join us for campus events, athletic competitions, and academic showcases.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="bg-unk-blue text-white p-4">
                  <div className="text-unk-gold font-bold text-sm">{event.date}</div>
                  <div className="text-sm opacity-80">{event.time}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-unk-blue mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <Link
                    to="/contact"
                    className="text-unk-blue font-semibold hover:text-unk-gold transition-colors inline-flex items-center gap-1"
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/about"
              className="text-unk-blue font-semibold hover:text-unk-gold transition-colors inline-flex items-center gap-2"
            >
              View All Events <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-unk-gold to-unk-gold-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-unk-blue/80 mb-8 max-w-2xl mx-auto">
            Take the first step toward your future. Apply today and discover why thousands of 
            students choose UNK for their college experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
            <Link
              to="/contact"
              className="bg-white text-unk-blue px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors border-2 border-unk-blue"
            >
              Request Information
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;