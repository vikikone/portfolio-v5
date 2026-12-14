export const RESEARCH = {
  status: "Bachelor's thesis · Metropolia University of Applied Sciences",
  title: "Automated Dependency Management in JavaScript Applications",
  lead: "Modern software applications rely heavily on external dependencies. Keeping them secure, compatible and up to date requires continuous maintenance. My thesis explores how dependency management can be effectively automated while accounting for application-specific requirements and preserving developer control.",
  threads: [
    {
      title: "Dependency automation",
      body: "I investigated and implemented automated dependency management solutions using GitHub Dependabot and GitHub Actions, focusing on update strategies, dependency compatibility, automated validation and the lifecycle of dependency update pull requests.",
    },
    {
      title: "Application-specific maintenance",
      body: "Through two practical case studies at Zalando, I explored how dependency management strategies differ between an actively developed application and an application in maintenance mode. The research examines how development priorities, operational requirements and application lifecycle influence automation decisions.",
    },
    {
      title: "Software supply chain security",
      body: "I investigated how automated vulnerability detection and targeted security updates can reduce security risks while balancing maintenance effort, technical constraints and application stability.",
    },
  ],
  principle:
    "Effective automation is not about automating everything, but about understanding what should be automated, why and to what extent.",
  closing:
    "This research reflects my broader interest in software engineering practices that improve security, maintainability and long-term software reliability through thoughtful automation.",
};