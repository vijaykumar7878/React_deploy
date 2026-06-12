import {
  FaPhone,
  FaEnvelope,
  FaLinkedin,
  FaGithub
} from "react-icons/fa";
import "./Project.css"

export default function Contact() {
  return (
    <section className="contact">
      <h1 className="contacttitle">
        Contact
      </h1>

      <div className="contactdata">

        <div className="space-y-5">

          <p >
            <FaPhone className="ph" />
                  +91 96181 93477
          </p>

          <p>
            <FaEnvelope className="ph" />
            :~ sram82445@gmail.com
          </p>

          <p>
            <FaLinkedin className="ph" />
            :~linkedin.com/in/yourprofile
          </p>

          <p>
            <FaGithub className="ph" />
            :~github.com/yourgithub
          </p>

        </div>
      </div>
    </section>
  );
}