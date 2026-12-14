export const RESEARCH = {
  status: "Bachelor's thesis · Metropolia University of Applied Sciences",
  title: "Automated Dependency Management in JavaScript Applications: A Zalando Case Study",
  lead: "This thesis investigates automated dependency management in JavaScript applications, focusing on dependency compatibility, software supply chain security and integration into existing CI/CD workflows. The research is based on two practical case studies conducted at Zalando.",
  threads: [
    {
      title: "Dependency automation",
      body: "Automated dependency update workflows were implemented using GitHub Dependabot and GitHub Actions, incorporating dependency grouping, version constraints, update scheduling, CI validation and stale pull request management.",
    },
    {
      title: "Application-specific maintenance strategies",
      body: "Dependency management strategies were evaluated across different application lifecycle stages, comparing preventive maintenance in an actively developed application with security-focused maintenance in an application approaching retirement.",
    },
    {
      title: "Software supply chain security",
      body: "Automated vulnerability detection, severity-based prioritisation and targeted security remediation were examined, with consideration of transitive dependencies, version compatibility and application stability.",
    },
  ],
  principle:
    "Effective dependency automation requires application-specific configuration, reliable automated validation and informed developer decision-making.",
  closing:
    "The research highlights the role of automation in reducing manual maintenance effort, mitigating security risks and supporting long-term software maintainability.",
};