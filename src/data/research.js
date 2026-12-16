export const RESEARCH = {
  thesisUrl: "https://www.theseus.fi/home",
  thesisPdfUrl: "/thesis.pdf",
  status: "Bachelor's thesis · Metropolia University of Applied Sciences",
  title: "Automated Dependency Management in JavaScript Applications",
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

export const RESEARCH_FI = {
  thesisUrl: "https://www.theseus.fi/home",
  thesisPdfUrl: "/thesis.pdf",
  status: "Opinnäytetyö (AMK) · Metropolia Ammattikorkeakoulu",
  title: "Riippuvuuksien hallinnan automatisointi JavaScript-sovelluksissa",
  lead: "Opinnäytetyössä tutkittiin riippuvuuksien hallinnan automatisointia JavaScript-sovelluksissa. Tutkimuksessa keskityttiin riippuvuuksien yhteensopivuuteen, ohjelmistojen toimitusketjun tietoturvaan ja automaation liittämiseen olemassa oleviin CI/CD-prosesseihin. Työ perustuu kahteen Zalandolla tehtyyn tapaustutkimukseen.",
  threads: [
    {
      title: "Riippuvuuspäivitysten automatisointi",
      body: "Riippuvuuksien päivitykset automatisoitiin GitHub Dependabotin ja GitHub Actionsin avulla. Työhön kuului riippuvuuksien ryhmittely, versiorajojen määrittely, päivitysten ajoitus, muutosten tarkistus CI-putkessa ja pitkään avoinna olleiden muutospyyntöjen hallinta.",
    },
    {
      title: "Sovelluskohtaiset ylläpitostrategiat",
      body: "Työssä arvioitiin riippuvuuksien hallintaa sovelluksen elinkaaren eri vaiheissa. Vertailussa olivat aktiivisesti kehitettävän sovelluksen ennakoiva ylläpito ja pian käytöstä poistuvan sovelluksen tietoturvaan painottuva ylläpito.",
    },
    {
      title: "Ohjelmistojen toimitusketjun tietoturva",
      body: "Työssä tarkasteltiin haavoittuvuuksien automaattista tunnistamista, niiden priorisointia vakavuuden perusteella ja tietoturvakorjausten kohdentamista. Tarkastelussa huomioitiin myös välilliset riippuvuudet, versioiden yhteensopivuus ja sovelluksen vakaus.",
    },
  ],
  principle:
    "Riippuvuuksien hallinnan tehokas automatisointi edellyttää sovelluskohtaisia asetuksia, luotettavia automaattisia tarkistuksia ja kehittäjiltä tietoon perustuvia päätöksiä.",
  closing:
    "Tutkimus osoittaa, miten automaatio voi vähentää käsin tehtävää ylläpitotyötä, pienentää tietoturvariskejä ja helpottaa ohjelmistojen ylläpitoa pitkällä aikavälillä.",
};
