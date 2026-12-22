import { skillRows } from "../data/skills.js";
import SectionHead from "./SectionHead.jsx";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section-flush-top">
      <div className="wrap">
        <SectionHead
          title="What I"
          accent="do"
          index="03"
          label="Skills"
        />

        <div className="rows">
          {skillRows.map((row) => (
            <div
              className="row reveal"
              key={row.number}
              style={row.delay ? { "--delay": row.delay } : undefined}
            >
              <span className="row-num">{row.number}</span>
              <div>
                <h3>{row.title}</h3>
                <p>{row.description}</p>
              </div>
              <div className="row-chips">
                {row.chips.map((chip) => (
                  <span className="tag" key={chip}>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
