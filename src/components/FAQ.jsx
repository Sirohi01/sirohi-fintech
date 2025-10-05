import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      category: "General",
      questions: [
        {
          question: "Sirohi Fintech क्या है और यह कैसे काम करता है?",
          answer: "Sirohi Fintech एक comprehensive financial app है जो EMI tracking, credit score monitoring, document storage, और instant loans की सुविधा प्रदान करता है। यह आपकी सभी financial needs को एक ही platform पर पूरा करता है।"
        },
        {
          question: "क्या यह app free है?",
          answer: "हां, हमारा basic plan बिल्कुल free है जिसमें EMI tracking, basic credit score check, और document storage की सुविधा है। Advanced features के लिए premium plans भी available हैं।"
        },
        {
          question: "कौन सी languages support करता है?",
          answer: "हमारा app Hindi, English, और अन्य regional languages जैसे Marathi, Gujarati, और Rajasthani को support करता है।"
        }
      ]
    },
    {
      category: "Security & Privacy",
      questions: [
        {
          question: "मेरा data कितना secure है?",
          answer: "हम bank-grade 256-bit encryption का use करते हैं। आपका सभी personal और financial data encrypted form में store होता है। हम Indian data protection laws का पूरा compliance करते हैं।"
        },
        {
          question: "क्या आप मेरी personal information share करते हैं?",
          answer: "नहीं, हम आपकी personal information को third parties के साथ share नहीं करते। केवल loan applications के लिए आपकी consent के साथ partner NBFCs को जरूरी information share करते हैं।"
        },
        {
          question: "Document locker कितना safe है?",
          answer: "Document locker में सभी documents encrypted form में store होते हैं। Access के लिए OTP verification जरूरी है। आप कभी भी documents को delete या download कर सकते हैं।"
        }
      ]
    },
    {
      category: "Credit Score & EMI",
      questions: [
        {
          question: "Credit score कैसे check करता है app?",
          answer: "हम CIBIL और Experian जैसी authorized credit bureaus से आपका credit score fetch करते हैं। Real-time updates के लिए premium plan में monthly updates मिलते हैं।"
        },
        {
          question: "EMI reminders कैसे काम करते हैं?",
          answer: "आप अपनी सभी EMIs add कर सकते हैं और due date से पहले WhatsApp, SMS, या push notification के through reminder मिलते हैं। Smart alerts भी मिलते हैं।"
        },
        {
          question: "Credit score improve करने के tips मिलते हैं?",
          answer: "हां, app में personalized tips और suggestions मिलते हैं जो आपके credit behavior के basis पर दिए जाते हैं। Financial education section में detailed guides भी हैं।"
        }
      ]
    },
    {
      category: "Loans & Applications",
      questions: [
        {
          question: "Loan कैसे apply करूं?",
          answer: "App में personalized loan offers दिखते हैं। आप eligibility check कर सकते हैं और directly partner NBFCs के through apply कर सकते हैं। Process बहुत simple और fast है।"
        },
        {
          question: "Loan approval में कितना time लगता है?",
          answer: "हमारे partner NBFCs instant approval देते हैं qualified candidates को। Usually 24-48 hours में loan amount आपके account में credit हो जाता है।"
        },
        {
          question: "कौन से documents चाहिए loan के लिए?",
          answer: "Basic documents जैसे Aadhaar, PAN, salary slips, bank statements चाहिए। सभी documents आप app के document locker में safely store कर सकते हैं।"
        }
      ]
    },
    {
      category: "Technical Support",
      questions: [
        {
          question: "अगर app में कोई problem आए तो क्या करूं?",
          answer: "आप हमारे 24/7 customer support से contact कर सकते हैं। In-app chat, email (manishsirohi023@gmail.com), या phone (+91 9568259784) के through help मिल जाएगी।"
        },
        {
          question: "App कौन से devices पर चलता है?",
          answer: "हमारा app Android और iOS दोनों पर available है। Minimum Android 6.0 और iOS 12.0 की requirement है।"
        },
        {
          question: "Internet connection जरूरी है क्या?",
          answer: "Real-time features के लिए internet connection जरूरी है, लेकिन कुछ basic features offline भी काम करते हैं जैसे stored documents देखना।"
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex, questionIndex) => {
    const index = categoryIndex * 100 + questionIndex;
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            आपके सभी सवालों के जवाब यहाँ हैं। अगर कोई और doubt है तो हमसे contact करें।
          </p>
        </div>

        <div className="space-y-8">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                  {categoryIndex + 1}
                </span>
                {category.category}
              </h3>
              
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const index = categoryIndex * 100 + questionIndex;
                  const isOpen = openIndex === index;
                  
                  return (
                    <div key={questionIndex} className="bg-white rounded-lg shadow-sm">
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-medium text-gray-900 pr-4">
                          {faq.question}
                        </span>
                        <span className={`text-blue-600 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Still Have Questions?
          </h3>
          <p className="text-blue-100 mb-6">
            हमारी expert team आपकी help के लिए 24/7 available है
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:manishsirohi023@gmail.com"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              📧 Email Support
            </a>
            <a 
              href="tel:+919568259784"
              className="bg-white/20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors"
            >
              📞 Call Support
            </a>
          </div>
        </div>

        {/* Quick Help */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-blue-50 rounded-xl">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl">📚</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">User Guide</h4>
            <p className="text-sm text-gray-600 mb-4">
              Step-by-step app usage guide
            </p>
            <button className="text-blue-600 font-medium text-sm">
              Download Guide →
            </button>
          </div>

          <div className="text-center p-6 bg-green-50 rounded-xl">
            <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl">💬</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Live Chat</h4>
            <p className="text-sm text-gray-600 mb-4">
              Instant help through in-app chat
            </p>
            <button className="text-green-600 font-medium text-sm">
              Start Chat →
            </button>
          </div>

          <div className="text-center p-6 bg-purple-50 rounded-xl">
            <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl">🎥</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Video Tutorials</h4>
            <p className="text-sm text-gray-600 mb-4">
              Watch how-to videos in Hindi
            </p>
            <button className="text-purple-600 font-medium text-sm">
              Watch Videos →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;