import { createElement, Fragment } from "react";

export const PROFILE_FI = {
  tagline: "Kehitän full stack -ohjelmistoja ja integroin liiketoimintaa tukevia yritysjärjestelmiä.",
  contactBlurb: "Etsin ohjelmistokehityksen työmahdollisuuksia vuodelle 2027. Jos työskentelet kiinnostavan projektin parissa, etenkin verkko- tai mobiilikehityksen tai AWS:n parissa, kuulisin siitä mielelläni.",
};

export const ABOUT_FI = [
  createElement(
    Fragment,
    null,
    "Kirjoitan parhaillaan ",
    createElement("a", { href: "#research", className: "text-link" }, "opinnäytetyötä"),
    " riippuvuuksien hallinnasta, valmistaudun AWS Certified Cloud Practitioner -kokeeseen ja etsin seuraavaa työpaikkaani ohjelmistokehityksen parissa.",
  ),
  createElement(
    Fragment,
    null,
    "Minulla on yli neljän vuoden kokemus IT-alalta, muun muassa yritysjärjestelmistä, logistiikasta ja verkkokaupasta. Viimeksi olin ohjelmistokehitysharjoittelussa Zalandolla, jossa työskentelin laajojen ja suuren kuormituksen ohjelmistojärjestelmien parissa. Lisäksi toteutin verkkosivuston ",
    createElement(
      "a",
      {
        href: "https://iwwof.com/",
        target: "_blank",
        rel: "noopener noreferrer",
        className: "text-link",
      },
      "IWWOF",
    ),
    "-järjestölle, joka tukee yli 11 000 työssäkäyvää naista Suomessa.",
  ),
  "Taustassani yhdistyvät liiketoiminnan johtaminen ja ohjelmistokehitys. Liiketoiminnan johtamisen tutkinto ja yli kolmen vuoden kokemus B2B-alalta ovat opettaneet minulle, kuinka tärkeää on kehittää liiketoiminnan tavoitteita tukevia ohjelmistoja.",
];

export const HIGHLIGHTS_FI = [
  { label: "Interests", value: "Ohjelmistokehitys, pilviteknologiat ja tekoäly" },
  { label: "Education", value: "Tieto- ja viestintätekniikan insinööri (AMK), ohjelmistotekniikka, Metropolia. Valmistun keväällä 2027." },
  { label: "Experience", value: "Yli neljä vuotta ohjelmistokehityksessä, muun muassa yritysjärjestelmien, logistiikan ja verkkokaupan parissa" },
  { label: "Seeking", value: "Ohjelmistokehityksen työmahdollisuuksia vuonna 2027" },
];

export const EDUCATION_FI = {
  "Metropolia UAS": {
    name: "Tieto- ja viestintätekniikan insinööri (AMK)",
    place_name: "Metropolia Ammattikorkeakoulu",
    place_description: "Metropolia tarjoaa tutkinto-ohjelmia muun muassa tekniikan, liiketalouden, terveydenhuollon ja kulttuurin aloilla.",
    location: "Helsinki, Suomi",
    link: "https://www.metropolia.fi/",
  },
  KEUDA: {
    name: "Tieto- ja viestintätekniikan perustutkinto",
    place_description: "Keuda tarjoaa ammatillista koulutusta muun muassa tieto- ja viestintätekniikan alalla.",
    location: "Kerava, Suomi",
  },
  "Ural State Mining University": {
    name: "Kandidaatin tutkinto, liiketoiminnan johtaminen",
    place_description: "Uralin valtiollinen kaivosyliopisto Jekaterinburgissa tarjoaa tutkinto-ohjelmia muun muassa tekniikan, luonnontieteiden ja johtamisen aloilla.",
    location: "Jekaterinburg, Venäjä",
  },
};

export const EXPERIENCE_FI = {
  Zalando: {
    name: "Ohjelmistokehitysharjoittelija",
    date_title: "5/2026–9/2026",
    place_description: "Zalando on berliiniläinen verkkokauppayritys, joka myy muoti- ja lifestyle-tuotteita.",
    location: "Helsinki, Suomi",
  },
  Mindioo: {
    name: "Käyttöliittymäkehittäjä",
    date_title: "4/2024–8/2024",
    place_description: "Mindioo kehittää digitaalisia ratkaisuja eri toimialoille ja keskittyy käyttökokemukseen ja uusiin teknologioihin.",
    location: "München, Saksa (etätyö)",
  },
  "TUTORS Finland Oy": {
    name: "Käyttöliittymäkehittäjä",
    date_title: "5/2023–10/2023",
    place_description: "TUTORS Finland Oy tarjoaa verkko-opetusta ja tukiopetusta Suomessa.",
    location: "Espoo, Suomi",
    link: "https://www.tutors.fi/",
  },
  "KORUS Consulting CIS": {
    name: "EDI-asiantuntija",
    place_description: "KORUS Consulting CIS tarjoaa konsultointia tietotekniikan ja viestintäjärjestelmien alalla.",
    location: "Pietari, Venäjä",
  },
};

export const PROJECTS_FI = {
  "karto-android": {
    desc: "Karto on Kotlinilla toteutettu Android-sovellus matkojen suunnitteluun ja hallintaan.",
    bullets: [
      "Toteutin helppokäyttöisen käyttöliittymän Jetpack Composella.",
      "Integroin Google Mapsin navigointia ja sijainnin seurantaa varten.",
      "Käytin Roomia paikalliseen tiedontallennukseen.",
      "Mahdollistin matkatietojen käytön ilman verkkoyhteyttä.",
      "Optimoin käyttöliittymän eri Android-laitteille.",
    ],
  },
  "book-garden": {
    desc: "Uusia kirjoja myyvä verkkokauppa, jossa on kirjautuminen, ostoskori ja mahdollisuus kirjoittaa arvosteluja.",
    bullets: [
      "Suunnittelin käyttöliittymän ja käyttökokemuksen Figmassa.",
      "Toteutin koko taustajärjestelmän itsenäisesti Node.js:llä ja Expressillä (MVC).",
      "Suunnittelin MongoDB-tietokannan ja tietomallit Mongoosea käyttäen.",
      "Rakensin REST-rajapinnan, jossa on 33 päätepistettä ja JWT-tunnistautuminen.",
      "Testasin rajapintaa Jestillä ja Supertestillä.",
      "Dokumentoin rajapinnan Swaggerilla.",
    ],
  },
  "minimal-notepad": {
    desc: "JavaFX:llä ja Spring Bootilla toteutettu työpöytäsovellus muistiinpanojen tekemiseen, järjestämiseen ja jakamiseen.",
    bullets: [
      "Rakensin REST-rajapinnan Spring Bootilla ja Java 17:llä.",
      "Toteutin JWT-tunnistautumisen ja suojasin rajapinnan päätepisteet.",
      "Suunnittelin MariaDB-tietokannan Hibernate JPA:n avulla.",
      "Toteutin muistiinpanojen, ryhmien ja luokkien luonnin, haun, muokkauksen ja poiston.",
      "Lokalisoin taustajärjestelmän englanniksi, suomeksi, venäjäksi ja kiinaksi.",
      "Rakensin CI/CD-putken Dockerilla, Jenkinsillä ja SonarQubella sekä käytin testauksessa JUnit 5:tä ja JaCoCoa.",
    ],
  },
  "tennis-club-webpage": {
    desc: "Paikallisen tennisseuran verkkosivusto, jossa on kalenteri ja varausjärjestelmä.",
    bullets: [
      "Rakensin tennisseuran verkkosivuston Reactilla, Vitellä ja TypeScriptillä.",
      "Suunnittelin mukautuvan käyttöliittymän Tailwind CSS:llä.",
      "Lisäsin kuvagallerian React PhotoSwipella.",
      "Käytin kuvakkeisiin Font Awesomea ja Heroiconsia.",
      "Kontitin sovelluksen Dockerilla ja automatisoin työnkulut GitHub Actionsilla.",
      "Julkaisin sivuston Vercelissä.",
    ],
  },
};

export const PORTFOLIOS_FI = {
  v4: { label: "Versio 04", title: "Projektikuvauksiin keskittyvä portfolio", description: "Next.js ja Three.js. Portfolion ytimessä ovat yksityiskohtaiset projektikuvaukset." },
  v3: { label: "Versio 03", title: "Ohjelmistokehitysportfolioni", description: "HTML, CSS ja JavaScript. Pääosassa ohjelmistoprojektit ja tekninen osaaminen." },
  v2: { label: "Versio 02", title: "Projektiportfolio", description: "Ensimmäinen React-versioni, jossa projektit saivat omat sivunsa." },
  v1: { label: "Versio 01", title: "Ensimmäinen portfolioni", description: "Yksinkertainen esittelysivu." },
};

export const SKILL_DEFINITIONS_FI = {
  "JavaScript (ES6+)": "Ohjelmointikieli vuorovaikutteisten verkkosivujen ja sovellusten kehittämiseen.",
  TypeScript: "JavaScriptin laajennus, jonka staattinen tyypitys auttaa löytämään virheitä kehityksen aikana.",
  Java: "Yleiskäyttöinen ohjelmointikieli, jota käytetään usein JVM-sovelluksiin.",
  Kotlin: "Tiivis ohjelmointikieli, joka toimii yhteen Javan ja JVM:n kanssa.",
  Python: "Helppolukuinen yleiskäyttöinen ohjelmointikieli.",
  SQL: "Kieli relaatiotietokantojen tietojen hakemiseen ja hallintaan.",
  React: "JavaScript-kirjasto, jolla rakennetaan käyttöliittymiä uudelleenkäytettävistä komponenteista.",
  "Next.js": "React-sovelluskehys full stack -verkkosovellusten rakentamiseen.",
  Redux: "Kirjasto sovelluksen jaetun tilan ennakoitavaan hallintaan.",
  HTML5: "Vakiintunut merkintäkieli verkkosivujen rakenteen kuvaamiseen.",
  CSS3: "Tyylikieli verkkosivujen asettelun ja ulkoasun määrittämiseen.",
  "Tailwind CSS": "CSS-kehys, jossa käyttöliittymä tyylitellään pienillä apuluokilla.",
  GraphQL: "Rajapintojen kyselykieli, jolla asiakas voi pyytää tarvitsemansa tiedot.",
  "Node.js": "Suoritusympäristö JavaScriptin ajamiseen selaimen ulkopuolella.",
  Express: "Kevyt verkkosovelluskehys Node.js-sovelluksille ja -rajapinnoille.",
  "Spring Boot": "Java-kehys itsenäisten, tuotantovalmiiden Spring-sovellusten rakentamiseen.",
  "REST APIs": "HTTP-rajapintoja, jotka rakentuvat resurssien ja vakiotoimintojen ympärille.",
  "Hibernate JPA": "Java-työkalu, joka yhdistää sovelluksen oliot relaatiotietokannan tauluihin.",
  MongoDB: "Dokumenttitietokanta, joka tallentaa dataa joustaviin, JSONin kaltaisiin dokumentteihin.",
  PostgreSQL: "Avoimen lähdekoodin relaatiotietokanta, joka tukee monipuolisia tietotyyppejä.",
  MySQL: "Laajasti käytetty relaatiotietokannan hallintajärjestelmä.",
  MariaDB: "Avoimen lähdekoodin relaatiotietokanta, joka on kehitetty MySQL-yhteensopivaksi.",
  AWS: "Amazonin pilvialusta esimerkiksi laskentaan, tallennukseen ja tietokantoihin.",
  Docker: "Alusta sovellusten pakkaamiseen ja ajamiseen konteissa.",
  Kubernetes: "Alusta konttisovellusten käyttöönottoon, skaalaukseen ja hallintaan.",
  "CI/CD": "Käytännöt ohjelmistomuutosten automaattiseen koostamiseen, testaukseen ja julkaisuun.",
  Jenkins: "Automaatiopalvelin, jota käytetään usein ohjelmistojen koostamiseen ja testaamiseen.",
  GCP: "Googlen pilvialusta laskenta-, tallennus-, data- ja sovelluspalveluille.",
  Git: "Hajautettu versionhallintajärjestelmä koodimuutosten seurantaan.",
  Jira: "Työkalu tehtävien, ongelmien ja ohjelmistoprojektien seurantaan.",
  Confluence: "Yhteinen työtila dokumentointiin ja tiedon jakamiseen.",
  Linear: "Projektinhallintatyökalu tiimin tehtävien suunnitteluun ja seurantaan.",
  Postman: "Alusta rajapintojen luomiseen, testaukseen ja dokumentointiin.",
  Figma: "Yhteistyötyökalu käyttöliittymien suunnitteluun ja prototyyppien tekemiseen.",
  Agile: "Ketterä, vaiheittainen tapa kehittää ohjelmistoja yhteistyön ja palautteen avulla.",
  Scrum: "Ketterä viitekehys, joka jakaa työn lyhyisiin, määräaikaisiin sprintteihin.",
  Storybook: "Työkalu käyttöliittymäkomponenttien kehittämiseen ja dokumentointiin erillään sovelluksesta.",
};
