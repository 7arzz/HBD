export default function ProgressDots({ sections, activeSection, onSelect }) {
  return (
    <nav className="progress-dots" aria-label="Section navigation">
      {sections.map((section) => (
        <button
          key={section.id}
          type="button"
          className={`dot${activeSection === section.id ? ' active' : ''}`}
          aria-label={`Go to ${section.label}`}
          aria-current={activeSection === section.id ? 'step' : undefined}
          onClick={() => onSelect(section.id)}
        />
      ))}
    </nav>
  );
}
