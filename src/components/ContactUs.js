import React, { useRef, useState } from "react";
import "./ContactUs.css";
import { useReveals } from "../motion";
import { Split } from "../motion/Split";
import Magnetic from "../motion/Magnetic";
import { units, contact } from "../data/content";

const EMPTY = {
  name: "",
  companyName: "",
  phone: "",
  email: "",
  description: "",
  specifications: "",
  quantity: "",
  measurement: "",
};

const FIELDS = [
  { name: "name", label: "Your name", half: true },
  { name: "companyName", label: "Company name", half: true },
  { name: "phone", label: "Phone", type: "tel", half: true },
  { name: "email", label: "Email", type: "email", half: true },
  { name: "description", label: "Describe the box you need", textarea: true },
  { name: "specifications", label: "Specifications (GSM / BF / BS)", half: true },
  { name: "measurement", label: "Measurements in mm (L × W × H)", half: true },
  { name: "quantity", label: "Quantity", hint: "MOQ: 1,000 pcs for 5 ply · 2,500 pcs for 3 ply" },
];

export default function ContactUs() {
  const ref = useRef(null);
  useReveals(ref);
  const [formData, setFormData] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // "ok" | "error" | null

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const data = {
      to: process.env.REACT_APP_EMAIL,
      subject: `"Request for quotation from ${formData.companyName}"`,
      from: formData.email,
      text: `
      Name : ${formData.name}
      Company Name : ${formData.companyName}
      Email : ${formData.email}
      Phone Number : ${formData.phone}
      Description : ${formData.description}
      Specifications : ${formData.specifications}
      Quantity : ${formData.quantity}
      Measurement : ${formData.measurement}
      `,
    };

    try {
      const response = await fetch(`${process.env.REACT_APP_BASE_URL}/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setStatus("ok");
        setFormData(EMPTY);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error.message);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact" ref={ref}>
      <div className="container contact__grid">
        <aside className="contact__info">
          <p className="eyebrow">Get a quote</p>
          <Split as="h1" className="display contact__title" text={"Let's talk\n*packaging.*"} />
          <p className="lead" data-reveal>
            Share what you ship and we'll come back with the right board, construction and price — usually within one
            working day.
          </p>

          <div className="contact__direct" data-reveal="stagger">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp" />
              <span>
                <small>WhatsApp</small>Chat with our team
              </span>
            </a>
            <a href={`mailto:${contact.email}`}>
              <i className="fa fa-envelope" />
              <span>
                <small>Email</small>
                {contact.email}
              </span>
            </a>
          </div>

          <div className="contact__units" data-reveal="stagger">
            {units.map((u) => (
              <div key={u.no}>
                <small>{u.no}</small>
                <p>{u.name}</p>
                <p className="muted">{u.city}</p>
              </div>
            ))}
          </div>
        </aside>

        <form className="qform" onSubmit={handleSubmit} data-reveal>
          <div className="qform__head">
            <h2>Request a quotation</h2>
            <p className="muted">All fields are required.</p>
          </div>
          <div className="qform__fields">
            {FIELDS.map((f) => {
              const Tag = f.textarea ? "textarea" : "input";
              return (
                <div className={`field${f.half ? " field--half" : ""}`} key={f.name}>
                  <Tag
                    id={f.name}
                    name={f.name}
                    type={f.textarea ? undefined : f.type || "text"}
                    rows={f.textarea ? 4 : undefined}
                    value={formData[f.name]}
                    onChange={handleChange}
                    placeholder=" "
                    required
                  />
                  <label htmlFor={f.name}>{f.label}</label>
                  <i aria-hidden="true" />
                  {f.hint && <small className="field__hint">{f.hint}</small>}
                </div>
              );
            })}
          </div>

          <div className="qform__foot">
            <Magnetic>
              <button className="pbtn qform__submit" type="submit" disabled={loading}>
                {loading ? <span className="qform__spinner" aria-hidden="true" /> : null}
                {loading ? "Sending…" : "Send request"} {!loading && <span className="arrow">→</span>}
              </button>
            </Magnetic>
            <p className={`qform__status${status ? ` is-${status}` : ""}`} role="status" aria-live="polite">
              {status === "ok" && "Thank you — your request has been sent. We'll be in touch shortly."}
              {status === "error" && "Sorry, we couldn't send that. Please try again or message us on WhatsApp."}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
