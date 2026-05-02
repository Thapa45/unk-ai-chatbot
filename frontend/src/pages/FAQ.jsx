import { useState } from 'react';
import { ChevronDown, ChevronUp, Search, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'Admissions',
      questions: [
        {
          q: 'What are the admission requirements for UNK?',
          a: 'UNK requires a minimum 2.0 GPA on a 4.0 scale for admission. ACT score of 20 or SAT score of 1030 is recommended but not required for most programs. Official high school transcripts and application fee are required.'
        },
        {
          q: 'When is the application deadline?',
          a: 'UNK offers rolling admissions, meaning we accept applications year-round. However, the priority deadline for fall semester is March 1, and for spring semester is November 1. Early application is recommended for scholarship consideration.'
        },
        {
          q: 'Is UNK test-optional?',
          a: 'Yes, UNK is test-optional for most undergraduate programs. Students can choose whether to submit ACT or SAT scores. However, some programs like Education and Nursing may require test scores for scholarship eligibility.'
        },
        {
          q: 'Can I transfer credits from another university?',
          a: 'Yes, UNK accepts transfer credits from regionally accredited institutions. Credits with a grade of C or better typically transfer. Official transcripts from all previously attended institutions are required. Contact the Registrar at 308-865-8566 for evaluation.'
        },
        {
          q: 'What is the acceptance rate at UNK?',
          a: 'UNK has an open admissions policy for Nebraska residents meeting minimum requirements. Approximately 85-90% of applicants are admitted. We believe in providing accessible education to all qualified students.'
        }
      ]
    },
    {
      category: 'Tuition & Financial Aid',
      questions: [
        {
          q: 'How much does tuition cost at UNK?',
          a: 'For the 2024-25 academic year, tuition is $325 per credit hour for Nebraska residents and $410 per credit hour for non-residents. A full-time semester (15 credits) costs approximately $4,875 for in-state and $6,150 for out-of-state students.'
        },
        {
          q: 'What financial aid is available?',
          a: 'UNK offers federal grants, state grants, institutional scholarships, work-study programs, and student loans. 90.3% of freshmen receive some form of financial aid. The average need-based scholarship for freshmen is $12,696.'
        },
        {
          q: 'How do I apply for financial aid?',
          a: 'Complete the FAFSA (Free Application for Federal Student Aid) at fafsa.gov using UNK\'s school code 002558. Submit by March 1 for priority consideration. The Financial Aid Office can be reached at 308-865-8241.'
        },
        {
          q: 'Are there scholarships specifically for UNK?',
          a: 'Yes! UNK offers over $20 million in scholarships annually. These include academic scholarships, talent-based scholarships (music, art, athletics), departmental scholarships, and need-based grants. Apply through the UNK scholarship portal.'
        },
        {
          q: 'What is the average student debt at graduation?',
          a: 'The average UNK graduate carries approximately $24,000 in student loan debt, which is below the national average. Our financial aid counselors work with students to minimize debt through grants and scholarships.'
        }
      ]
    },
    {
      category: 'Academics',
      questions: [
        {
          q: 'How many majors does UNK offer?',
          a: 'UNK offers 81 undergraduate majors, 32 graduate programs, 23 pre-professional programs, and numerous certificate options. Popular majors include Business Administration, Education, Nursing, Psychology, and Criminal Justice.'
        },
        {
          q: 'What is the student-to-faculty ratio?',
          a: 'UNK maintains a 19:1 student-to-faculty ratio, with an average class size of 28 students. This ensures personalized attention and meaningful interaction between students and professors.'
        },
        {
          q: 'Does UNK offer online programs?',
          a: 'Yes, UNK offers numerous online and hybrid programs, particularly at the graduate level. Many education, business, and healthcare programs can be completed partially or fully online. Check with specific departments for availability.'
        },
        {
          q: 'Are there research opportunities for undergraduates?',
          a: 'Absolutely! UNK encourages undergraduate research through the Office of Research Services. Students can participate in faculty-led research, present at conferences, and access facilities like the Nebraska Center for Energy Sciences Research.'
        },
        {
          q: 'What academic support services are available?',
          a: 'UNK provides free tutoring through the Academic Achievement Center, writing assistance at the Writing Center, career counseling, disability services, and academic advising. All services are included in student fees.'
        }
      ]
    },
    {
      category: 'Campus Life',
      questions: [
        {
          q: 'Is on-campus housing required?',
          a: 'First-year students living more than 50 miles from campus are required to live on campus for their first year. After that, housing is optional. Approximately 25% of UNK students live in residence halls.'
        },
        {
          q: 'What dining options are available on campus?',
          a: 'UNK offers multiple dining options including Casey Commons (all-you-care-to-eat), Loper Landing (food court with multiple vendors), Starbucks, Einstein Bros. Bagels, and convenience stores. Meal plans are available for residence hall students.'
        },
        {
          q: 'How many student organizations are there?',
          a: 'UNK has over 100 student organizations including academic clubs, cultural organizations, Greek life, recreational sports, volunteer groups, and special interest clubs. The Student Union hosts the Office of Student Life.'
        },
        {
          q: 'What athletics programs does UNK have?',
          a: 'UNK Lopers compete in NCAA Division II as members of the MIAA conference. Sports include football, basketball, volleyball, soccer, track & field, cross country, golf, tennis, and softball. Home games are at Memorial Stadium.'
        },
        {
          q: 'Is the campus safe?',
          a: 'UNK Public Safety provides 24/7 campus patrol, emergency blue light phones, safety escorts, and crime prevention programs. Kearney is consistently ranked as one of the safest cities in Nebraska. Annual security reports are available online.'
        }
      ]
    },
    {
      category: 'Visitor Information',
      questions: [
        {
          q: 'How do I schedule a campus tour?',
          a: 'Campus tours are available Monday-Friday during the academic year. Register online at unk.edu/visit or call Admissions at 308-865-8531. Tours include campus highlights, residence hall visits, and meetings with admissions counselors.'
        },
        {
          q: 'Where can visitors park on campus?',
          a: 'Visitor parking is available in lots V1, V2, and V3 near the Student Union. Daily permits cost $5 and can be purchased at the Public Safety office (Neff Hall) or via the ParkMobile app. Parking is free on weekends.'
        },
        {
          q: 'Are there hotels near campus?',
          a: 'Kearney has numerous hotels within 5 minutes of campus, including several along Highway 30. The UNK Conference Services office can provide recommendations and group rates for visiting families. Many hotels offer shuttle service.'
        },
        {
          q: 'What is there to do in Kearney?',
          a: 'Kearney offers the Great Platte River Road Archway Monument, Museum of Nebraska Art, Fort Kearny State Historical Park, shopping at Central Mall, local restaurants, and seasonal events. The city has a population of 33,000 with small-town charm.'
        },
        {
          q: 'When are the best times to visit campus?',
          a: 'Fall (September-October) and Spring (March-April) are ideal for visits when classes are in session. Avoid finals weeks (mid-December and early May). Summer visits are quieter but you can still tour campus and meet with staff.'
        }
      ]
    }
  ];

  // Flatten FAQs for search
  const allFAQs = faqs.flatMap(category => 
    category.questions.map(q => ({ ...q, category: category.category }))
  );

  // Filter based on search
  const filteredFAQs = searchTerm
    ? allFAQs.filter(faq => 
        faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allFAQs;

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-unk-blue mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about admissions, academics, campus life, and more.
            Can't find what you're looking for? Chat with our AI assistant or contact us directly.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-10">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-unk-gold focus:ring-2 focus:ring-unk-gold/20 text-lg transition-all"
            />
          </div>
        </div>

        {/* Chat Widget CTA */}
        <div className="bg-unk-blue text-white rounded-2xl p-6 mb-10 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <MessageCircle className="text-unk-gold" size={28} />
            <div>
              <h3 className="font-bold text-lg">Still have questions?</h3>
              <p className="text-gray-300 text-sm">Our AI assistant is available 24/7 to help you</p>
            </div>
          </div>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-chat-widget'))}
            className="bg-unk-gold text-unk-blue px-6 py-3 rounded-lg font-bold hover:bg-unk-gold-light transition-colors whitespace-nowrap"
          >
            Open Chat
          </button>
        </div>

        {/* FAQ Sections */}
        {searchTerm ? (
          /* Search Results View */
          <div className="space-y-4">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(`search-${index}`)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div>
                      <span className="inline-block px-3 py-1 bg-unk-blue/10 text-unk-blue text-sm font-medium rounded-full mb-2">
                        {faq.category}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900">{faq.q}</h3>
                    </div>
                    {openIndex === `search-${index}` ? (
                      <ChevronUp className="text-unk-gold flex-shrink-0" size={20} />
                    ) : (
                      <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                    )}
                  </button>
                  <AnimatePresence>
                    {openIndex === `search-${index}` && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No questions found matching "{searchTerm}"</p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="mt-4 text-unk-blue font-semibold hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Category View */
          faqs.map((category, catIndex) => (
            <div key={catIndex} className="mb-10">
              <h2 className="text-2xl font-bold text-unk-blue mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-unk-gold rounded-full"></span>
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.questions.map((faq, faqIndex) => {
                  const globalIndex = `${catIndex}-${faqIndex}`;
                  return (
                    <motion.div
                      key={globalIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: faqIndex * 0.05 }}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <button
                        onClick={() => toggleFAQ(globalIndex)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.q}</h3>
                        {openIndex === globalIndex ? (
                          <ChevronUp className="text-unk-gold flex-shrink-0 ml-4" size={20} />
                        ) : (
                          <ChevronDown className="text-gray-400 flex-shrink-0 ml-4" size={20} />
                        )}
                      </button>
                      <AnimatePresence>
                        {openIndex === globalIndex && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))
        )}

        {/* Contact CTA */}
        <div className="mt-16 bg-gradient-to-r from-unk-blue to-unk-blue-light text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Still Need Help?</h2>
          <p className="text-gray-200 mb-6 max-w-xl mx-auto">
            Our admissions team is here to answer any questions you have. 
            Reach out via phone, email, or schedule a campus visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="bg-unk-gold text-unk-blue px-8 py-3 rounded-lg font-bold hover:bg-unk-gold-light transition-colors"
            >
              Contact Us
            </a>
            <a 
              href="tel:3088658441"
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/20 transition-colors"
            >
              Call 308-865-8441
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;