// Data for each language shown on the page
const LANGS = {
  python: {
    name: "Python",
    use: "Data analysis, automation, AI, and web back ends",
    level: "Easiest to read",
    start: "Install Python, then run: python hello.py",
    code: `name = "world"
print(f"Hello, {name}!")

prices = [4, 9, 12]
print(sum(prices))`
  },
  java: {
    name: "Java",
    use: "Android apps, large business systems, and back-end services",
    level: "Moderate: more rules, very structured",
    start: "Install a JDK, then run: javac Main.java && java Main",
    code: `public class Main {
  public static void main(String[] args) {
    String name = "world";
    System.out.println("Hello, " + name + "!");
  }
}`
  },
  cpp: {
    name: "C++",
    use: "Games, operating systems, and performance-critical software",
    level: "Hardest: manual control of memory",
    start: "Install g++, then run: g++ main.cpp -o main && ./main",
    code: `#include <iostream>
#include <string>

int main() {
  std::string name = "world";
  std::cout << "Hello, " << name << "!\\n";
  return 0;
}`
  },
  sql: {
    name: "SQL",
    use: "Asking questions of databases and building reports",
    level: "Easy to start: reads like English",
    start: "Install SQLite or use a free online SQL playground",
    code: `SELECT name, price
FROM products
WHERE price < 20
ORDER BY price ASC
LIMIT 5;`
  }
};

// Which language fits which goal
const GOALS = [
  { label: "Data, AI, or automation", lang: "python", why: "Python has the simplest syntax and the biggest set of data and AI libraries." },
  { label: "Android or company software", lang: "java", why: "Java powers Android apps and many large business systems." },
  { label: "Games or fast systems", lang: "cpp", why: "C++ gives you direct control over speed and memory, which games and engines need." },
  { label: "Databases and reports", lang: "sql", why: "SQL is how you ask databases questions, and almost every job with data uses it." }
];

const goalsEl = document.getElementById("goals");
const pickEl = document.getElementById("pick");
const tabsEl = document.getElementById("tabs");
const panelEl = document.getElementById("panel");

function showLanguage(key) {
  const l = LANGS[key];
  document.querySelectorAll(".tab").forEach(function (t) {
    t.setAttribute("aria-selected", String(t.dataset.key === key));
  });
  panelEl.innerHTML = "";

  const h = document.createElement("h3");
  h.textContent = l.name;
  const meta = document.createElement("div");
  meta.className = "meta";
  [["Best for", l.use], ["Difficulty", l.level], ["Get started", l.start]].forEach(function (pair) {
    const s = document.createElement("span");
    s.textContent = pair[0] + ": " + pair[1];
    meta.appendChild(s);
  });
  const pre = document.createElement("pre");
  const code = document.createElement("code");
  code.textContent = l.code;
  pre.appendChild(code);
  const btn = document.createElement("button");
  btn.className = "copy";
  btn.textContent = "Copy code";
  btn.addEventListener("click", function () {
    navigator.clipboard.writeText(l.code).then(function () {
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = "Copy code"; }, 1500);
    }).catch(function () {
      btn.textContent = "Select the code and copy it manually";
    });
  });

  panelEl.append(h, meta, pre, btn);
}

Object.keys(LANGS).forEach(function (key) {
  const t = document.createElement("button");
  t.className = "tab";
  t.dataset.key = key;
  t.setAttribute("role", "tab");
  t.textContent = LANGS[key].name;
  t.addEventListener("click", function () { showLanguage(key); });
  tabsEl.appendChild(t);
});

GOALS.forEach(function (g) {
  const b = document.createElement("button");
  b.className = "goal";
  b.textContent = g.label;
  b.addEventListener("click", function () {
    pickEl.textContent = "Start with " + LANGS[g.lang].name + ". " + g.why;
    showLanguage(g.lang);
  });
  goalsEl.appendChild(b);
});

showLanguage("python");
