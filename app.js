const skillGroups = [
  { name: "JavaScript", aliases: ["javascript", "js"] },
  { name: "TypeScript", aliases: ["typescript", "ts"] },
  { name: "React", aliases: ["react", "react.js", "reactjs"] },
  { name: "Next.js", aliases: ["next.js", "nextjs"] },
  { name: "Vue", aliases: ["vue", "vue.js", "vuejs"] },
  { name: "Angular", aliases: ["angular"] },
  { name: "Node.js", aliases: ["node.js", "nodejs", "node"] },
  { name: "Python", aliases: ["python"] },
  { name: "Java", aliases: ["java"] },
  { name: "C#", aliases: ["c#", "c sharp"] },
  { name: "C++", aliases: ["c++", "cpp"] },
  { name: "Go", aliases: ["golang", "go language"] },
  { name: "Ruby", aliases: ["ruby"] },
  { name: "PHP", aliases: ["php"] },
  { name: "SQL", aliases: ["sql"] },
  { name: "PostgreSQL", aliases: ["postgresql", "postgres"] },
  { name: "MySQL", aliases: ["mysql"] },
  { name: "MongoDB", aliases: ["mongodb", "mongo db"] },
  { name: "AWS", aliases: ["aws", "amazon web services"] },
  { name: "Azure", aliases: ["azure", "microsoft azure"] },
  { name: "Google Cloud", aliases: ["google cloud", "gcp"] },
  { name: "Docker", aliases: ["docker"] },
  { name: "Kubernetes", aliases: ["kubernetes", "k8s"] },
  { name: "Git", aliases: ["git", "github", "gitlab"] },
  { name: "Figma", aliases: ["figma"] },
  { name: "Tableau", aliases: ["tableau"] },
  { name: "Power BI", aliases: ["power bi", "powerbi"] },
  { name: "Excel", aliases: ["excel", "microsoft excel"] },
  { name: "Looker", aliases: ["looker"] },
  { name: "Salesforce", aliases: ["salesforce"] },
  { name: "HubSpot", aliases: ["hubspot"] },
  { name: "SEO", aliases: ["seo", "search engine optimization"] },
  { name: "Google Analytics", aliases: ["google analytics", "ga4"] },
  { name: "A/B testing", aliases: ["a/b testing", "ab testing", "split testing"] },
  { name: "Machine learning", aliases: ["machine learning", "ml"] },
  { name: "Data analysis", aliases: ["data analysis", "data analytics"] },
  { name: "Project management", aliases: ["project management", "project planning"] },
  { name: "Agile", aliases: ["agile", "scrum", "kanban"] },
  { name: "UI/UX", aliases: ["ui/ux", "ux design", "user experience", "user interface"] },
  { name: "REST APIs", aliases: ["rest api", "rest apis", "restful api", "api development"] },
  { name: "GraphQL", aliases: ["graphql"] },
  { name: "HTML", aliases: ["html"] },
  { name: "CSS", aliases: ["css"] },
  { name: "Leadership", aliases: ["leadership", "team leadership", "people management"] },
  { name: "Communication", aliases: ["communication", "written communication", "verbal communication"] },
  { name: "Customer research", aliases: ["customer research", "user research", "market research"] },
  { name: "Financial modeling", aliases: ["financial modeling", "financial modelling"] },
  { name: "Content strategy", aliases: ["content strategy", "content marketing"] },
];

const stopWords = new Set(("a an and are as at be been by can for from had has have i in into is it its of on or our that the their them they this to was we were will with you your about across after all also any apply around based before being build business collaborate company customer day deliver develop each engineering ensure every experience find first focus following grow help high including individual interested join key looking make manage more most new not opportunity other overview part partner people position role requirements responsible results skills someone strong support take team through time use using work working years" ).split(" "));

const resumeField = document.querySelector("#resume");
const jobField = document.querySelector("#job-description");
const form = document.querySelector("#match-form");
const errorMessage = document.querySelector("#form-error");

function normalizeText(value) {
  return value.toLowerCase().replace(/c\+\+/g, " cpp ").replace(/c#/g, " csharp ").replace(/a\/b/g, " ab ").replace(/[^a-z0-9+#]+/g, " ").replace(/\s+/g, " ").trim();
}

function containsAlias(text, alias) {
  const normalized = normalizeText(text);
  const normalizedAlias = normalizeText(alias);
  return normalizedAlias.length > 0 && (` ${normalized} `).includes(` ${normalizedAlias} `);
}

function findSkills(text) {
  return skillGroups.filter((skill) => skill.aliases.some((alias) => containsAlias(text, alias)));
}

function extractKeywords(text, limit = 14) {
  const counts = new Map();
  for (const word of normalizeText(text).split(" ")) {
    if (word.length < 4 || stopWords.has(word) || /^\d+$/.test(word)) continue;
    counts.set(word, (counts.get(word) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word]) => word);
}

function displayKeyword(word) {
  return word.split(" ").map((part) => part ? part[0].toUpperCase() + part.slice(1) : part).join(" ");
}

function createChip(label, kind) {
  const chip = document.createElement("span");
  chip.className = `keyword-chip ${kind}`;
  chip.textContent = label;
  return chip;
}

function renderChips(target, labels, kind, emptyText) {
  target.replaceChildren();
  if (labels.length === 0) {
    const empty = document.createElement("span");
    empty.className = "empty-chip";
    empty.textContent = emptyText;
    target.append(empty);
    return;
  }
  labels.slice(0, 6).forEach((label) => target.append(createChip(label, kind)));
}

function updateCounts() {
  const wordCount = (value) => value.trim() ? value.trim().split(/\s+/).length : 0;
  document.querySelector("#resume-count").textContent = `${wordCount(resumeField.value)} words`;
  document.querySelector("#job-count").textContent = `${wordCount(jobField.value)} words`;
}

function analyzeMatch(resume, jobDescription) {
  const resumeSkills = findSkills(resume);
  const jobSkills = findSkills(jobDescription);
  const jobWords = extractKeywords(jobDescription);
  const normalizedResume = normalizeText(resume);

  const skillMatches = jobSkills.filter((skill) => resumeSkills.some((resumeSkill) => resumeSkill.name === skill.name));
  const missingSkills = jobSkills.filter((skill) => !skillMatches.some((match) => match.name === skill.name));
  const keywordMatches = jobWords.filter((word) => containsAlias(resume, word));
  const missingWords = jobWords.filter((word) => !keywordMatches.includes(word));

  const totalWeight = jobSkills.length * 2 + jobWords.length;
  const earnedWeight = skillMatches.length * 2 + keywordMatches.length;
  const score = totalWeight ? Math.round((earnedWeight / totalWeight) * 100) : 0;
  const combinedMatches = [...skillMatches.map((skill) => skill.name), ...keywordMatches.filter((word) => !skillMatches.some((skill) => skill.aliases.some((alias) => containsAlias(alias, word))))];
  const combinedMissing = [...missingSkills.map((skill) => skill.name), ...missingWords.filter((word) => !missingSkills.some((skill) => skill.aliases.some((alias) => containsAlias(alias, word))))];

  return { score, matches: [...new Set(combinedMatches)], missing: [...new Set(combinedMissing)], requiredCount: jobSkills.length + jobWords.length, resumeLength: normalizedResume.length };
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";
  const resume = resumeField.value.trim();
  const jobDescription = jobField.value.trim();
  if (!resume || !jobDescription) {
    errorMessage.textContent = "Add both texts to create your role snapshot.";
    return;
  }
  if (resume.length < 40 || jobDescription.length < 40) {
    errorMessage.textContent = "Add a little more detail to each field for a useful comparison.";
    return;
  }

  const result = analyzeMatch(resume, jobDescription);
  document.querySelector("#score-ring").style.setProperty("--score", `${result.score * 3.6}deg`);
  document.querySelector("#score-ring").setAttribute("aria-label", `${result.score}% keyword match estimate`);
  document.querySelector("#score-value").textContent = `${result.score}%`;
  document.querySelector("#matched-count").textContent = result.matches.length;
  document.querySelector("#missing-count").textContent = result.missing.length;

  const title = result.score >= 75 ? "A strong starting point." : result.score >= 45 ? "Good foundations to build on." : "Find your clearest story.";
  const message = result.score >= 75
    ? "Your text shares several useful signals with this role. Refine the details to make your fit easy to see."
    : result.score >= 45
      ? "There is a promising overlap. Review the role language and bring relevant examples forward."
      : "Look for relevant experience you can describe more clearly, then review the role's key language.";
  document.querySelector("#results-title").textContent = title;
  document.querySelector("#score-message").textContent = result.requiredCount
    ? message
    : "We could not find enough role keywords to compare. Try adding more detail to the job description.";
  renderChips(document.querySelector("#matched-keywords"), result.matches, "", "No shared signals found yet");
  renderChips(document.querySelector("#missing-keywords"), result.missing, "", "No extra keywords to review");
});

resumeField.addEventListener("input", updateCounts);
jobField.addEventListener("input", updateCounts);

document.querySelector("#sample-button").addEventListener("click", () => {
  resumeField.value = "Product analyst with 5 years of experience using SQL, Python, Tableau, and A/B testing to turn customer behavior into clear product recommendations. Partnered with design and engineering teams to define metrics, build dashboards, and improve onboarding. Led user research and presented findings to senior stakeholders.";
  jobField.value = "We are looking for a product analyst to shape our customer experience. You will use SQL and Python to analyze product data, build dashboards in Tableau, and design A/B testing plans. Collaborate with engineering, design, and product teams, communicate insights to stakeholders, and use customer research to guide decisions. Experience with analytics, experimentation, and clear storytelling is a plus.";
  updateCounts();
  errorMessage.textContent = "";
  form.scrollIntoView({ behavior: "smooth", block: "center" });
});

updateCounts();
