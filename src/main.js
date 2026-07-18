const lessons = [
  {
    title: '1. Computer basics',
    telugu: 'Files, folders, browser, terminal ante enti ani mundu ardham chesukondi.',
    method: 'Daily 20 minutes keyboard practice cheyandi. Shortcuts: Ctrl+S, Ctrl+Z, Ctrl+F.'
  },
  {
    title: '2. HTML structure',
    telugu: 'HTML app ki skeleton. h1, p, button, form tags tho content rayali.',
    method: 'One page create chesi headings, list, form add cheyandi.'
  },
  {
    title: '3. CSS styling',
    telugu: 'CSS app ki design. Colors, spacing, responsive layout ikkada set chestam.',
    method: 'Classes use cheyandi. Mobile first design follow avvandi.'
  },
  {
    title: '4. JavaScript logic',
    telugu: 'JavaScript user clicks, form data, app behavior ni control chestundi.',
    method: 'Small functions rayandi: addTask(), deleteTask(), validateInput().' 
  },
  {
    title: '5. Backend/API',
    telugu: 'Frontend direct database ni touch cheyakudadhu. Backend API madhyalo undali.',
    method: 'GET, POST, PUT, DELETE routes nerchukondi.'
  },
  {
    title: '6. Database',
    telugu: 'Database lo users, tasks, lessons tables save chestam.',
    method: 'Schema plan chesi id, title, created_at fields add cheyandi.'
  },
  {
    title: '7. Debug and deploy',
    telugu: 'Console errors chudandi, tests run cheyandi, taruvata deploy cheyandi.',
    method: 'npm run build success ayyaka hosting ki upload cheyandi.'
  }
];

const rules = [
  'Variable names clear ga rayali: userName, taskTitle, lessonSteps.',
  'Oka function oka pani matrame cheyali. Big function ni small parts ga split cheyandi.',
  'Secrets/API keys frontend lo pettakandi. Backend environment variables use cheyandi.',
  'Code save chesaka browser console lo errors check cheyandi.',
  'Comments ni confusing code explain cheyadaniki use cheyandi, every line ki kaadu.',
  'Git commits small ga cheyandi: feature, fix, style ani separate ga.'
];

const databaseSteps = [
  {
    title: 'Plan tables',
    text: 'users(id, name, email), lessons(id, title), progress(user_id, lesson_id, status) laga schema design cheyandi.'
  },
  {
    title: 'Create backend route',
    text: 'Example: POST /api/progress route form data receive chesi validate chestundi.'
  },
  {
    title: 'Connect database safely',
    text: 'DB URL ni .env file lo pettandi. Frontend bundle lo secret leak avvakudadhu.'
  },
  {
    title: 'Fetch from frontend',
    text: 'fetch("/api/progress", { method: "POST", body: JSON.stringify(data) }) use cheyandi.'
  },
  {
    title: 'Handle errors',
    text: 'try/catch route handlers lo use chesi user ki simple message chupinchandi.'
  },
  {
    title: 'Test data flow',
    text: 'Submit button click → API request → database row → success response ani verify cheyandi.'
  }
];

function renderLessons() {
  document.querySelector('#lessonTimeline').innerHTML = lessons.map((lesson) => `
    <article class="timeline-item glass-card">
      <h3>${lesson.title}</h3>
      <p><strong>Telugu:</strong> ${lesson.telugu}</p>
      <p><strong>Easy method:</strong> ${lesson.method}</p>
    </article>
  `).join('');
}

function renderRules() {
  document.querySelector('#ruleList').innerHTML = rules.map((rule) => `<li>${rule}</li>`).join('');
}

function renderDatabaseSteps() {
  document.querySelector('#databaseSteps').innerHTML = databaseSteps.map((step, index) => `
    <article class="db-step glass-card">
      <span>${String(index + 1).padStart(2, '0')}</span>
      <h3>${step.title}</h3>
      <p>${step.text}</p>
    </article>
  `).join('');
}

function checkCode(code) {
  const findings = [];

  if (!code.trim()) findings.push('Code empty ga undi. First function or HTML snippet paste cheyandi.');
  if (code.includes('var ')) findings.push('var badulu let/const use cheyandi. Block scope safe ga untundi.');
  if (code.includes('console.log')) findings.push('console.log debugging ki ok, final production lo remove/check cheyandi.');
  if (/function\s+\w+\([^)]*\)\s*{[\s\S]*[^;\s]\n}/.test(code)) findings.push('Line ending semicolons missing undachu. Formatter run cheyandi.');
  if (code.includes('innerHTML') && !code.includes('sanitize')) findings.push('innerHTML use chesthe user input sanitize cheyali. XSS risk untundi.');
  if (code.includes('API_KEY') || code.includes('SECRET')) findings.push('API keys frontend code lo pettakandi. Backend .env lo store cheyandi.');
  if (!/[{};]/.test(code)) findings.push('Idi natural text laga undi. Real code paste chesi malli check cheyandi.');

  if (findings.length === 0) {
    findings.push('Basic checks pass ayyayi. Next: npm run build, browser console, and real tests run cheyandi.');
  }

  return findings;
}

function bindChecker() {
  const input = document.querySelector('#codeInput');
  const output = document.querySelector('#bugResults');
  document.querySelector('#checkCodeBtn').addEventListener('click', () => {
    const findings = checkCode(input.value);
    output.innerHTML = `<ul>${findings.map((finding) => `<li>${finding}</li>`).join('')}</ul>`;
  });
}

renderLessons();
renderRules();
renderDatabaseSteps();
bindChecker();
