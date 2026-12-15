import { useState } from "react";
import { skillGroups } from "./data";

export default function CompetencyExplorer() {
  const [activeGroup, setActiveGroup] = useState(skillGroups[0].id);
  const active = skillGroups.find((group) => group.id === activeGroup) ?? skillGroups[0];

  return (
    <div className="competency-map">
      <div className="competency-intro">
        <p className="section-lede">
          A broad toolkit across secure systems, software delivery, and the platforms that connect
          them. Select a domain to explore.
        </p>
        <p className="competency-note">Capabilities shown as areas of experience, not proficiency scores.</p>
      </div>
      <div className="competency-layout">
        <div className="competency-constellation" role="group" aria-label="Competency domains">
          <div className="constellation-core" aria-hidden="true">
            <span>DP</span>
            <i />
          </div>
          <div className="constellation-orbit constellation-orbit-one" aria-hidden="true" />
          <div className="constellation-orbit constellation-orbit-two" aria-hidden="true" />
          <svg className="constellation-lines" viewBox="0 0 420 340" aria-hidden="true">
            <path d="M210 170 100 74M210 170 324 64M210 170 348 177M210 170 300 283M210 170 96 272" />
          </svg>
          <div className="constellation-controls">
            {skillGroups.map((group, index) => (
              <button
                className={`constellation-point point-${index + 1}`}
                type="button"
                key={group.id}
                aria-pressed={activeGroup === group.id}
                onClick={() => setActiveGroup(group.id)}
              >
                <span className="point-indicator" aria-hidden="true" />
                <span>{group.name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="competency-detail" aria-live="polite">
          <div className="competency-detail-heading">
            <div>
              <p className="mono-label">Selected domain</p>
              <h3>{active.name}</h3>
            </div>
            <span className="skill-count">{String(active.skills.length).padStart(2, "0")} skills</span>
          </div>
          <p className="competency-summary">{active.summary}</p>
          <ul className="skill-list">
            {active.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
