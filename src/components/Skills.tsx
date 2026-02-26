export default function Skills() {
  const skillCategories = [
    {
      category: 'IT & Infrastructure',
      skills: ['Linux System Administration', 'Network & Log Monitoring', 'System Configuration & Hardening', 'RBAC', 'Cloud Infrastructure Management'],
    },
    {
      category: 'Cybersecurity',
      skills: ['SIEM Implementation', 'Log Analysis & Threat Detection', 'Incident Monitoring', 'Access Control Validation', 'Secure Configuration Review', 'Vulnerability Awareness'],
    },
    {
      category: 'Programming',
      skills: ['Python', 'JavaScript', 'TypeScript', 'Node.js', 'Express', 'RESTful API Design'],
    },
    {
      category: 'Cloud & Databases',
      skills: ['AWS (S3, EC2, IAM)', 'MongoDB', 'SQL', 'Authentication Architecture'],
    },
    {
      category: 'Tools & Practices',
      skills: ['Git & Version Control', 'Linux CLI', 'API Testing Tools', 'Secure Configuration Review'],
    },
  ];

  return (
    <section id="skills" className="section-container bg-gradient-to-b from-slate-900/30 to-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <p className="text-slate-400 text-lg">Technical capabilities across security, infrastructure, and development</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={category.category}
              className="cyber-border bg-slate-800/40 p-8 rounded-lg hover:bg-slate-800/60 transition-colors"
              style={{
                animation: `slideInUp 0.6s ease-out ${idx * 0.08}s both`,
              }}
            >
              <h3 className="text-lg font-bold text-cyan-400 mb-6 flex items-center">
                <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></span>
                {category.category}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-start">
                    <span className="text-cyan-400 mr-3 mt-1">▸</span>
                    <span className="text-slate-300">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
