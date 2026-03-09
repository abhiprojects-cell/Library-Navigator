export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-[1400px] mx-auto px-10 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* College Info */}
        <div>
          <h3 className="serif text-2xl font-bold text-white mb-4">
            College of Engineering, Adoor
          </h3>
          <p className="text-slate-300 leading-relaxed text-sm">
            A Government Engineering College established in 1995 by the
            Institute of Human Resource Development (IHRD), affiliated to APJ
            Abdul Kalam Technological University and approved by AICTE, New
            Delhi.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Browse Books</li>
            <li className="hover:text-white cursor-pointer">About Library</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li className="hover:text-white cursor-pointer">Library Rules</li>
            <li className="hover:text-white cursor-pointer">
              Digital Resources
            </li>
            <li className="hover:text-white cursor-pointer">
              Book Reservation
            </li>
            <li className="hover:text-white cursor-pointer">Help & Support</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <p className="text-slate-300 text-sm leading-relaxed">
            College of Engineering, Adoor <br />
            Manakala P.O., Adoor <br />
            Pathanamthitta, Kerala – 691551 <br />
            Phone: +91 4734 231995 <br />
            Mobile: +91 85470 05100 <br />
            Email: ceadoor@ihrd.ac.in <br />
            Website:{" "}
            <a
              href="https://www.cea.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300"
            >
              cea.ac.in
            </a>
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-700 py-4 text-center text-slate-400 text-xs">
        © 2026 College of Engineering, Adoor (IHRD). All rights reserved.
      </div>
    </footer>
  );
}
