import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Users, 
  Trophy, 
  Heart, 
  Target, 
  Lightbulb, 
  Globe, 
  Award,
  Building2,
  GraduationCap,
  Calendar,
  MapPin,
  ArrowRight,
  Star,
  CheckCircle2, 
  DollarSign
} from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const timeline = [
    {
      year: '1905',
      title: 'Founded as Kearney State Normal School',
      description: 'Established to train teachers for Nebraska schools with 117 students and 12 faculty members.'
    },
    {
      year: '1921',
      title: 'First Bachelor\'s Degrees Awarded',
      description: 'Expanded curriculum beyond teacher education to offer four-year degrees in liberal arts.'
    },
    {
      year: '1963',
      title: 'Became Kearney State College',
      description: 'Reflected growth into a comprehensive liberal arts college with expanded programs.'
    },
    {
      year: '1991',
      title: 'Joined University of Nebraska System',
      description: 'Became the University of Nebraska at Kearney, one of three UN system universities.'
    },
    {
      year: '2005',
      title: 'Centennial Celebration',
      description: 'Celebrated 100 years of educational excellence with enrollment exceeding 6,000 students.'
    },
    {
      year: '2024',
      title: 'Modern Excellence',
      description: 'Serving 7,000+ students with 81 undergraduate majors, 32 graduate programs, and state-of-the-art facilities.'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Student Success',
      description: 'Every decision we make centers on student learning, development, and achievement. We measure our success by your success.'
    },
    {
      icon: Lightbulb,
      title: 'Academic Excellence',
      description: 'Rigorous programs, dedicated faculty, and hands-on learning prepare graduates for meaningful careers and lifelong learning.'
    },
    {
      icon: Globe,
      title: 'Diversity & Inclusion',
      description: 'We welcome students from all backgrounds and believe diverse perspectives enrich our community and enhance learning.'
    },
    {
      icon: Heart,
      title: 'Community Engagement',
      description: 'UNK is deeply connected to Kearney and Nebraska. We partner with local organizations to make a positive impact.'
    },
    {
      icon: Award,
      title: 'Integrity',
      description: 'We uphold the highest ethical standards in education, research, and service to our students and community.'
    },
    {
      icon: BookOpen,
      title: 'Innovation',
      description: 'We embrace new ideas, technologies, and approaches to keep our programs relevant and forward-thinking.'
    }
  ];

  const leadership = [
    {
      name: 'Dr. Doug Kristensen',
      title: 'President, University of Nebraska System',
      image: '👨‍💼',
      bio: 'Leading the UN System since 2014, overseeing all three universities and medical center.'
    },
    {
      name: 'Dr. Mark Hagerott',
      title: 'Chancellor, UNK',
      image: '👨‍🏫',
      bio: 'UNK Chancellor since 2020, former Navy Captain with expertise in cybersecurity and education.'
    },
    {
      name: 'Dr. Lisa Madsen',
      title: 'Vice Chancellor for Academic Affairs',
      image: '👩‍🏫',
      bio: 'Oversees all academic programs, faculty development, and curriculum across UNK\'s four colleges.'
    },
    {
      name: 'Jason Kline',
      title: 'Vice Chancellor for Finance & Administration',
      image: '👨‍💼',
      bio: 'Manages university budget, facilities, human resources, and administrative operations.'
    }
  ];

  const colleges = [
    {
      name: 'College of Arts & Sciences',
      dean: 'Dr. Jennifer Knapp',
      students: '2,500+',
      programs: '35+ majors',
      description: 'The largest college at UNK, offering programs in natural sciences, social sciences, humanities, and mathematics.',
      highlights: ['Biology', 'Psychology', 'Criminal Justice', 'Political Science', 'English']
    },
    {
      name: 'College of Business & Technology',
      dean: 'Dr. John Orwig',
      students: '1,800+',
      programs: '20+ majors',
      description: 'AACSB-accredited business programs and cutting-edge technology degrees preparing students for modern careers.',
      highlights: ['Business Administration', 'Accounting', 'Computer Science', 'Engineering Technology', 'Management']
    },
    {
      name: 'College of Education',
      dean: 'Dr. Jennifer McCaslin',
      students: '1,500+',
      programs: '25+ majors',
      description: 'Nebraska\'s premier teacher education program with field experience starting in the first year.',
      highlights: ['Early Childhood Education', 'Elementary Education', 'Secondary Education', 'Special Education', 'Counseling']
    },
    {
      name: 'College of Fine Arts & Humanities',
      dean: 'Dr. Michael R. White',
      students: '1,200+',
      programs: '20+ majors',
      description: 'Nurturing creativity and communication through performance, studio art, design, and media programs.',
      highlights: ['Music', 'Theatre', 'Art & Design', 'Communication', 'Journalism']
    }
  ];

  const achievements = [
    {
      icon: Trophy,
      title: 'Top 10 Midwest Regional University',
      description: 'Ranked among the best regional universities in the Midwest by U.S. News & World Report.',
      color: 'bg-unk-blue'
    },
    {
      icon: DollarSign,
      title: 'Best Value College',
      description: 'Recognized for providing excellent education at an affordable price with strong financial aid packages.',
      color: 'bg-unk-gold'
    },
    {
      icon: Star,
      title: 'HLC Accredited Since 1913',
      description: 'Continuously accredited by the Higher Learning Commission for over 110 years.',
      color: 'bg-unk-blue'
    },
    {
      icon: CheckCircle2,
      title: '90%+ Job Placement Rate',
      description: 'UNK graduates find employment or continue education within 6 months of graduation.',
      color: 'bg-unk-gold'
    }
  ];

  const quickFacts = [
    { label: 'Founded', value: '1905' },
    { label: 'Students', value: '7,000+' },
    { label: 'Faculty', value: '400+' },
    { label: 'Staff', value: '500+' },
    { label: 'Undergraduate Majors', value: '81' },
    { label: 'Graduate Programs', value: '32' },
    { label: 'Student-Faculty Ratio', value: '19:1' },
    { label: 'Average Class Size', value: '28' },
    { label: 'Campus Size', value: '140 acres' },
    { label: 'Buildings', value: '50+' },
    { label: 'Student Organizations', value: '100+' },
    { label: 'NCAA Division', value: 'II' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-unk-blue via-unk-blue-light to-unk-blue text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-block px-4 py-2 bg-unk-gold/20 backdrop-blur-sm rounded-full mb-6 border border-unk-gold/30">
              <span className="text-unk-gold font-medium text-sm">Since 1905</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              About the University of<br />
              <span className="text-unk-gold">Nebraska at Kearney</span>
            </h1>
            
            <p className="text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              For over 115 years, UNK has been dedicated to providing accessible, affordable, 
              and high-quality education. We're more than a university—we're a community where 
              students discover their potential and prepare for meaningful careers.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/map"
                className="bg-unk-gold text-unk-blue px-6 py-3 rounded-lg font-bold hover:bg-unk-gold-light transition-colors"
              >
                Virtual Tour
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white/20 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-unk-blue text-white rounded-2xl p-8"
            >
              <div className="w-12 h-12 bg-unk-gold rounded-xl flex items-center justify-center mb-6">
                <Target className="text-unk-blue" size={24} />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                The University of Nebraska at Kearney is a comprehensive university committed to 
                providing accessible, affordable, and high-quality education. We foster a supportive 
                learning environment where students from diverse backgrounds can thrive academically, 
                professionally, and personally.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-unk-gold flex-shrink-0 mt-1" size={20} />
                  <span>Student-centered learning experiences</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-unk-gold flex-shrink-0 mt-1" size={20} />
                  <span>Accessible education for all qualified students</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-unk-gold flex-shrink-0 mt-1" size={20} />
                  <span>Community engagement and service</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-unk-gold flex-shrink-0 mt-1" size={20} />
                  <span>Research and creative scholarship</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-unk-gold text-unk-blue rounded-2xl p-8"
            >
              <div className="w-12 h-12 bg-unk-blue rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="text-unk-gold" size={24} />
              </div>
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-unk-blue/80 leading-relaxed mb-6">
                To be the premier student-centered university in the region, recognized for 
                academic excellence, transformative learning experiences, and positive impact 
                on our communities.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-unk-blue flex-shrink-0 mt-1" size={20} />
                  <span>Regional leader in undergraduate education</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-unk-blue flex-shrink-0 mt-1" size={20} />
                  <span>Nationally recognized programs</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-unk-blue flex-shrink-0 mt-1" size={20} />
                  <span>Strong industry and community partnerships</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="text-unk-blue flex-shrink-0 mt-1" size={20} />
                  <span>Inclusive, diverse campus community</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These guiding principles shape everything we do at UNK.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-unk-blue rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="text-unk-gold" size={24} />
                </div>
                <h3 className="text-xl font-bold text-unk-blue mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              Our History
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Over 115 years of educational excellence in Nebraska.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-unk-gold hidden md:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-gray-50 rounded-2xl p-6 shadow-md">
                      <div className="text-unk-gold font-bold text-2xl mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-unk-blue mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="w-4 h-4 bg-unk-blue rounded-full border-4 border-unk-gold flex-shrink-0 hidden md:block z-10" />

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              University Leadership
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet the leaders guiding UNK's mission and vision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-20 h-20 bg-unk-blue rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
                  {leader.image}
                </div>
                <h3 className="text-lg font-bold text-unk-blue mb-1">{leader.name}</h3>
                <p className="text-unk-gold font-medium text-sm mb-3">{leader.title}</p>
                <p className="text-gray-600 text-sm">{leader.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Colleges */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              Our Four Colleges
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Each college offers unique programs while working together to provide comprehensive education.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {colleges.map((college, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-unk-blue">{college.name}</h3>
                  <GraduationCap className="text-unk-gold" size={32} />
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-unk-blue font-bold text-lg">{college.dean}</div>
                    <div className="text-gray-500 text-sm">Dean</div>
                  </div>
                  <div className="bg-white rounded-lg p-3">
                    <div className="text-unk-blue font-bold text-lg">{college.students}</div>
                    <div className="text-gray-500 text-sm">Students</div>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{college.description}</p>

                <div className="mb-4">
                  <div className="text-sm font-semibold text-unk-blue mb-2">{college.programs}</div>
                  <div className="flex flex-wrap gap-2">
                    {college.highlights.map((program, i) => (
                      <span key={i} className="px-3 py-1 bg-unk-blue/10 text-unk-blue text-sm rounded-full">
                        {program}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to="/academics"
                  className="inline-flex items-center gap-2 text-unk-blue font-semibold hover:text-unk-gold transition-colors"
                >
                  Learn More <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-unk-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Recognition & Achievements
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">
              UNK has earned national recognition for excellence in education and value.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${achievement.color} rounded-2xl p-6 text-center`}
              >
                <achievement.icon className="w-12 h-12 text-unk-gold mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">{achievement.title}</h3>
                <p className="text-sm opacity-90">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Facts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-4">
              Quick Facts
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Key statistics about the University of Nebraska at Kearney.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {quickFacts.map((fact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-2xl md:text-3xl font-bold text-unk-blue mb-1">{fact.value}</div>
                <div className="text-sm text-gray-500">{fact.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-unk-gold to-unk-gold-light rounded-2xl p-8 text-center">
            <Award className="w-16 h-16 text-unk-blue mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-unk-blue mb-4">Accreditation</h2>
            <p className="text-unk-blue/80 mb-6 leading-relaxed">
              The University of Nebraska at Kearney is accredited by the Higher Learning Commission (HLC), 
              one of six regional accrediting bodies in the United States. This accreditation has been 
              continuously maintained since 1913, demonstrating our commitment to educational quality and 
              institutional effectiveness.
            </p>
            <p className="text-unk-blue/80 text-sm">
              Additional programmatic accreditations include AACSB (Business), CAEP (Education), 
              NASM (Music), and various professional certifications across our programs.
            </p>
          </div>
        </div>
      </section>

      {/* Campus & Community */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-unk-blue mb-6">
                Campus & Community
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                UNK's 140-acre campus features over 50 buildings including modern academic facilities, 
                residence halls, recreational centers, and performance spaces. Our campus is designed 
                to foster community, collaboration, and student success.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Located in Kearney, Nebraska—a city of 33,000 known for its safety, affordability, 
                and friendly community—UNK offers the perfect balance of college town atmosphere 
                and access to urban amenities.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="text-unk-gold" size={20} />
                  <span className="text-gray-700">2504 9th Ave, Kearney, NE 68849</span>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="text-unk-gold" size={20} />
                  <span className="text-gray-700">50+ Buildings on 140 Acres</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="text-unk-gold" size={20} />
                  <span className="text-gray-700">Kearney Population: 33,000</span>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <Link
                  to="/map"
                  className="bg-unk-blue text-white px-6 py-3 rounded-lg font-bold hover:bg-unk-blue-light transition-colors"
                >
                  View Campus Map
                </Link>
                <Link
                  to="/contact"
                  className="bg-white border-2 border-unk-blue text-unk-blue px-6 py-3 rounded-lg font-bold hover:bg-gray-50 transition-colors"
                >
                  Schedule a Visit
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-unk-blue rounded-2xl p-6 h-48 flex items-center justify-center">
                <span className="text-4xl">🏛️</span>
              </div>
              <div className="bg-unk-gold rounded-2xl p-6 h-48 flex items-center justify-center">
                <span className="text-4xl">📚</span>
              </div>
              <div className="bg-unk-gold rounded-2xl p-6 h-48 flex items-center justify-center">
                <span className="text-4xl">🎓</span>
              </div>
              <div className="bg-unk-blue rounded-2xl p-6 h-48 flex items-center justify-center">
                <span className="text-4xl">🌳</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-unk-blue to-unk-blue-light text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Want to Learn More?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Discover what makes UNK special. Schedule a campus tour, meet with admissions, 
            or explore our programs in person.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-unk-gold text-unk-blue px-8 py-4 rounded-xl font-bold text-lg hover:bg-unk-gold-light transition-colors"
            >
              Contact Admissions
            </Link>
            <Link
              to="/faq"
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-colors"
            >
              View FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;