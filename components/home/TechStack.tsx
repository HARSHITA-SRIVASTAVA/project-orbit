const technologies = [
  "Java",
  "Spring Boot",
  "React",
  "Node.js",
  "MongoDB",
  "AWS",
];

export default function TechStack() {
  return (
    <div>
      <p className="label-mono text-faint">Core Stack</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <li
            key={tech}
            className="rounded-lg border border-border bg-surface/60 px-3 py-1.5 font-mono text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}
