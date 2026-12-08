import { Link } from "react-router-dom";
import { FaLocationArrow, FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const hours = [
  { id: 1, day: "Monday", time: "9:00 AM - 10:00 PM" },
  { id: 2, day: "Tuesday", time: "9:00 AM - 10:00 PM" },
  { id: 3, day: "Wednesday", time: "9:00 AM - 10:00 PM" },
  { id: 4, day: "Thursday", time: "9:00 AM - 10:00 PM" },
  { id: 5, day: "Friday", time: "11:00 AM - 9:00 PM" },
  { id: 6, day: "Saturday", time: "12:00 AM - 9:00 PM" },
  // FIX: duplicated id 6 in the original (React duplicate-key warning).
  { id: 7, day: "Sunday", time: "12:00 PM - 5:00 PM" },
];

const Footer = () => {
  return (
    <footer className="container">
      <hr />
      <div className="content">
        <div>
          <img src="/logo.png" alt="logo" className="logo-img" />
        </div>
        <div>
          <h4>Quick Links</h4>
          {/* FIX: links are wrapped in <li> (a <ul> may only contain <li>). */}
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/appointment">Appointment</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Hours</h4>
          <ul>
            {hours.map((element) => (
              <li key={element.id}>
                <span>{element.day}</span>
                <span>{element.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <div>
            <FaPhone />
            <span>+91-854-205-0782</span>
          </div>
          <div>
            <MdEmail />
            <span>zmi@gmail.com</span>
          </div>
          <div>
            <FaLocationArrow />
            <span>Uttar Pradesh, India</span>
          </div>
        </div>
      </div>
      <div className="copyright">
        <hr />
        <span>
          Copyright 2024 © ZeeCare Medical Institute. All Rights Reserved.
          Privacy Policy
        </span>
      </div>
    </footer>
  );
};

export default Footer;
