import taxConsultantExpert from "../assets/tax-consultant-expert.png";
import calculator from "../assets/calculator.png";
import ageCalculator from "../assets/age-calculator.png";
import taskflowHub from "../assets/taskflow-hub.png";

export const projects = [
  {
    title: "Tax Consultant Expert",
    badge: "Featured · Live",
    year: "2026",
    href: "https://tax-consultant-expert.vercel.app/",
    image: taxConsultantExpert,
    imageClassName: "fit-contain",
    imageAlt:
      "Tax Consultant Expert website homepage with green header and Smart Tax Solutions heading",
    description:
      "A service website for a tax consultancy — presenting tax planning, accounting and advisory services clearly, with a Book Consultation call to action.",
    tags: ["React", "Bootstrap"],
    delay: null,
  },
  {
    title: "Calculator",
    badge: "Live Project",
    year: "2026",
    href: "https://basic-calculator-opal-rho.vercel.app/",
    image: calculator,
    imageClassName: "fit-contain",
    imageAlt:
      "Calculator project thumbnail showing a white calculator with black operator buttons",
    description:
      "A simple basic calculator rebuilt from scratch in a clean white, grey and black “Safaid Classic” palette — no gradients, just sharp contrast and tidy code.",
    tags: ["HTML", "CSS", "JavaScript"],
    delay: "0.12s",
  },
  {
    title: "Age Calculator",
    badge: "Live Project",
    year: "2026",
    href: "https://age-finder-calculator.vercel.app/",
    image: ageCalculator,
    imageClassName: "fit-contain",
    imageAlt:
      "Age Calculator page showing birth date input and calculated age result",
    description:
      "Enter a birth date and get the age in years, the total days lived, and the date of the next birthday — all calculated instantly in the browser.",
    tags: ["HTML", "CSS", "JavaScript"],
    delay: null,
  },
  {
    title: "TaskFlow-Hub",
    badge: "Live Project",
    year: "2026",
    href: "https://taskflow-hub-ivory.vercel.app/",
    image: taskflowHub,
    imageClassName: "crop-top",
    imageAlt:
      "TaskFlow-Hub task list with Add Task form and Complete and Delete buttons",
    description:
      "A simple task manager — add a task, mark it complete when it is done, or delete it, with a clean list layout that works on any screen.",
    tags: ["HTML", "CSS", "JavaScript"],
    delay: "0.12s",
  },
];
