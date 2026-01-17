import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUserGraduate,
  FaGlobe,
  FaCalendarAlt,
  FaBullhorn,
} from "react-icons/fa";

/* ============================
   NAV DATA (CMS READY)
============================ */
const NAV_DATA = {
  Academics: {
    gradient: "from-indigo-600 to-blue-600",
    sections: [
      {
        title: "Programs",
        items: [
          "Undergraduate",
          "Postgraduate",
          "Diploma",
          "Online Learning",
        ],
      },
      {
        title: "Academic Resources",
        items: [
          "Library",
          "Academic Calendar",
          "Examinations",
          "Policies",
        ],
      },
    ],
    highlight: {
      title: "Academic Excellence",
      desc: "Outcome-based education with industry-aligned curriculum.",
      cta: "Explore Programs",
    },
  },

  Admissions: {
    gradient: "from-emerald-600 to-teal-600",
    sections: [
      {
        title: "Apply",
        items: [
          "How to Apply",
          "Entry Requirements",
          "Important Dates",
        ],
      },
      {
        title: "Financial Aid",
        items: [
          "Tuition & Fees",
          "Scholarships",
          "Payment Options",
        ],
      },
    ],
    highlight: {
      title: "Start Your Journey",
      desc: "Simple, transparent and student-focused admissions process.",
      cta: "Apply Now",
    },
  },

  Research: {
    gradient: "from-violet-600 to-purple-600",
    sections: [
      {
        title: "Research Areas",
        items: [
          "AI & Data Science",
          "Engineering",
          "Health Sciences",
        ],
      },
      {
        title: "Outputs",
        items: [
          "Publications",
          "Research Centers",
          "Innovation Hub",
        ],
      },
    ],
    highlight: {
      title: "Research Impact",
      desc: "Driving innovation through globally recognized research.",
      cta: "View Research",
    },
  },

  Campus: {
    gradient: "from-cyan-600 to-sky-600",
    sections: [
      {
        title: "Student Life",
        items: ["Clubs", "Events", "Leadership", "Volunteering"],
      },
      {
        title: "Facilities",
        items: ["Hostels", "Sports", "Medical Center"],
      },
    ],
    highlight: {
      title: "Life at Campus",
      desc: "A vibrant, inclusive and globally connected campus.",
      cta: "Discover Campus",
    },
  },

  International: {
    gradient: "from-rose-600 to-pink-600",
    sections: [
      {
        title: "Global Programs",
        items: ["Exchange", "Dual Degree", "Study Abroad"],
      },
      {
        title: "Support",
        items: ["Visa Info", "International Office", "Guidance"],
      },
    ],
    highlight: {
      title: "Global Opportunities",
      desc: "International exposure with global partner universities.",
      cta: "Explore Global",
    },
  },
};

export default function UniversityNavbar() {
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <header className="relative z-50">
      {/* ================= UTILITY BAR ================= */}
      <div className="bg-slate-900 text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-1">
              <FaBullhorn /> Notices
            </span>
            <span className="flex items-center gap-1">
              <FaCalendarAlt /> Events
            </span>
            <span className="flex items-center gap-1">
              <FaGlobe /> Alumni
            </span>
          </div>

          <div className="flex gap-4 items-center">
            <span>info@university.edu</span>
            <a href="#" className="flex items-center gap-1 text-white">
              <FaUserGraduate /> Login
            </a>
            <button className="bg-blue-600 px-3 py-1 rounded text-white font-medium">
              Apply Now
            </button>
          </div>
        </div>
      </div>

      {/* ================= MAIN NAV ================= */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold text-indigo-700">
            UniversityName
          </div>

          <ul className="flex gap-8 font-medium text-gray-800">
            {Object.keys(NAV_DATA).map((item) => (
              <li
                key={item}
                onMouseEnter={() => setActiveMenu(item)}
                onMouseLeave={() => setActiveMenu(null)}
                className="relative cursor-pointer hover:text-indigo-600 transition"
              >
                {item}
                <span className="absolute left-0 -bottom-2 h-0.5 w-0 bg-indigo-600 transition-all duration-300 hover:w-full" />
              </li>
            ))}
            <li className="hover:text-indigo-600 cursor-pointer">About</li>
            <li className="hover:text-indigo-600 cursor-pointer">Contact</li>
          </ul>
        </div>
      </nav>

      {/* ================= MEGA MENU ================= */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 25 }}
            transition={{ duration: 0.25 }}
            className="absolute left-0 w-full bg-white border-t shadow-xl"
            onMouseEnter={() => setActiveMenu(activeMenu)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-4 gap-10">
              {/* LEFT SECTIONS */}
              {NAV_DATA[activeMenu].sections.map((section) => (
                <div key={section.title}>
                  <h4 className="font-semibold text-gray-900 mb-3">
                    {section.title}
                  </h4>
                  <ul className="space-y-2 text-sm">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="text-gray-600 hover:text-indigo-600 hover:translate-x-1 transition-all"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* HIGHLIGHT CARD */}
              <div
                className={`rounded-2xl p-6 text-white bg-gradient-to-br ${NAV_DATA[activeMenu].gradient}`}
              >
                <h3 className="text-xl font-semibold mb-2">
                  {NAV_DATA[activeMenu].highlight.title}
                </h3>
                <p className="text-sm opacity-90 mb-4">
                  {NAV_DATA[activeMenu].highlight.desc}
                </p>
                <button className="bg-white text-gray-900 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
                  {NAV_DATA[activeMenu].highlight.cta}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
