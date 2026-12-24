import roll from "../components/pages/Boxes/assets/2_ply_roll.jpeg";
import boardBox from "../components/pages/Boxes/assets/board_box.png";
import threePlyTray from "../components/pages/Boxes/assets/3_ply_tray.png";
import threePlySheet from "../components/pages/Boxes/assets/3_ply_sheet.png";
import fivePlySheet from "../components/pages/Boxes/assets/5_ply_sheet.jpeg";
import threePlyBox from "../components/pages/Boxes/assets/3_ply_corrugated_box.png";
import fivePlyBox from "../components/pages/Boxes/assets/5_ply_box.png";
import partition from "../components/pages/Boxes/assets/partition.png";
import dieCut from "../components/pages/Boxes/assets/DieCut.jpeg";

export const FOUNDED = 1997;
export const YEARS = new Date().getFullYear() - FOUNDED;

export const stats = [
  { value: YEARS, suffix: "", label: "Years of craft" },
  { value: 3700, suffix: "T", label: "Monthly capacity" },
  { value: 80, suffix: "+", label: "Skilled people" },
  { value: 30, suffix: "+", label: "Enterprise clients" },
  { value: 15000, suffix: "T", label: "Boxes delivered" },
];

export const steps = [
  {
    no: "01",
    title: "Kraft reels",
    text: "High-strength kraft liner and fluting paper, graded by GSM, BF and moisture before a single sheet is made.",
    img: "/images/hero-poster.jpg",
  },
  {
    no: "02",
    title: "5-ply corrugation",
    text: "A fully automatic high-speed corrugation plant bonds liners and flutes into rigid 3 and 5 ply board.",
    img: "/images/3.jpeg",
  },
  {
    no: "03",
    title: "Print",
    text: "Four-colour offset and lead-edge flexo printing put your brand on the box, sharp and consistent across every run.",
    img: "/images/lead_edge_feeding_flexo_corrugated_box_making_machine_for_all_kinds_carton .jpg",
  },
  {
    no: "04",
    title: "Die-cut",
    text: "Bobst flatbed and rotary die-cutters punch complex shippers and inserts to tolerances measured in fractions of a millimetre.",
    img: "/images/1.jpeg",
  },
  {
    no: "05",
    title: "Fold & glue",
    text: "High-speed folder gluers, auto gluers and stitchers finish every box, ready to pack, stack and ship.",
    img: "/images/2.jpeg",
  },
];

export const machines = [
  { img: "/images/1.jpeg", title: "Bobst High Speed Die Cut Punching", tag: "Die-cutting" },
  { img: "/images/2.jpeg", title: "High Speed Folder Gluer (FFG)", tag: "Finishing" },
  { img: "/images/3.jpeg", title: "High Speed 5 Ply Auto Corrugation Plant", tag: "Corrugation" },
  { img: "/images/4.jpeg", title: "Rotary Die Cut", tag: "Precision" },
  { img: "/images/5.jpeg", title: "4 Colour Offset Printing", tag: "Printing" },
  { img: "/images/image.jpeg", title: "Reel to Sheet Cutting", tag: "Cutting" },
  { img: "/images/automatic_gluer.jpeg", title: "Auto Gluer and Stitcher", tag: "Finishing" },
];

export const products = [
  { art: "box3", img: threePlyBox, title: "3 Ply Corrugated Boxes", tag: "Boxes", spec: "Light to medium duty shipping" },
  { art: "box5", img: fivePlyBox, title: "5 Ply Corrugated Boxes", tag: "Boxes", spec: "Heavy duty & export grade" },
  { art: "mailer", img: dieCut, title: "Die Cut Shippers", tag: "Die-cut", spec: "Self-locking, e-commerce ready" },
  { art: "carton", img: boardBox, title: "Mono Carton Boxes", tag: "Cartons", spec: "Retail-grade printed duplex" },
  { art: "sheet3", img: threePlySheet, title: "3 Ply Corrugated Sheets", tag: "Sheets", spec: "Cut to size, any flute" },
  { art: "sheet5", img: fivePlySheet, title: "5 Ply Corrugated Sheets", tag: "Sheets", spec: "Double-wall rigidity" },
  { art: "tray", img: threePlyTray, title: "Corrugated Trays", tag: "Trays", spec: "Display & transit trays" },
  { art: "partition", img: partition, title: "Partitions", tag: "Inserts", spec: "Protection for fragile goods" },
  { art: "roll", img: roll, title: "2 Ply Liner Rolls", tag: "Rolls", spec: "Wrapping & cushioning" },
];

export const customers = [
  "drl", "aurobindo", "mrf", "hetero", "eisai", "coromandel", "hormann", "msn", "kaveri", "paradise",
].map((k) => ({ key: k, src: `/images/customers_logo/${k}.jpg` }));

export const certifications = [
  { img: "/images/certifications/iso-9001.jpg", title: "ISO 9001:2015", area: "Quality management", text: "Documented, audited processes that deliver the same box every time." },
  { img: "/images/certifications/cert-iso-14001.png", title: "ISO 14001", area: "Environmental management", text: "Responsible sourcing, waste reduction and recycling across our units." },
  { img: "/images/certifications/cert-iso-45001.jpg", title: "ISO 45001", area: "Occupational safety", text: "A safe, trained workforce on every shift and every machine." },
  { img: "/images/certifications/iatf.png", title: "IATF 16949:2016", area: "Automotive quality", text: "Packaging trusted by the demanding automotive supply chain." },
];

export const units = [
  { no: "Unit 01", name: "Sri Maruti Packagings", city: "Bahadurpally, Hyderabad", est: 1997, cap: 1200, address: ["Tech Mahindra Road,", "Bahadurpally,", "Hyderabad - 500 055, India"] },
  { no: "Unit 02", name: "Sri Maruti Corrugators", city: "Suraram, Hyderabad", est: 2015, cap: 500, address: ["Suraram Village,", "Quthbulapur Mandal,", "Hyderabad - 500 055, India"] },
  { no: "Unit 03", name: "Sri I S Packaging Industries", city: "Rajahmundry, AP", est: 2023, cap: 2000, address: ["Sy. No: 618 & 619, Kalavacharlla Road,", "Rajanagaram, Rajahmundry,", "AP - 533 297, India"] },
];

export const contact = {
  whatsapp: "https://wa.me/9177776232",
  instagram: "https://www.instagram.com/maruti.packagings_",
  email: process.env.REACT_APP_EMAIL || "info@srimarutipackagings.com",
};
