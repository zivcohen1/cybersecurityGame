import { Activity, AlertTriangle, Award, CheckCircle, Clock, Database, Search, Shield, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import './app.css';

const CyberSOCAnalyst = () => {
  const [gameState, setGameState] = useState('menu');
  const [currentScenario, setCurrentScenario] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600);
  const [showResults, setShowResults] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);

  const [filter, setFilter] = useState('All');

  const scenarios = [
    {
      id: 1,
      title: "Suspicious Login Activity",
      difficulty: "Beginner",
      description: "Multiple failed login attempts detected. Investigate if this is a brute force attack.",
      briefing: "At 14:23 UTC, our SIEM detected 127 failed login attempts within 5 minutes from IP 203.0.113.45 targeting admin@company.com. The source IP is located in a country where we have no business operations.",
      logs: [
        { time: "14:23:12", event: "AUTH_FAIL", user: "admin@company.com", ip: "203.0.113.45", location: "Unknown Country" },
        { time: "14:23:15", event: "AUTH_FAIL", user: "admin@company.com", ip: "203.0.113.45", location: "Unknown Country" },
        { time: "14:23:18", event: "AUTH_FAIL", user: "admin@company.com", ip: "203.0.113.45", location: "Unknown Country" },
        { time: "14:23:21", event: "AUTH_FAIL", user: "admin@company.com", ip: "203.0.113.45", location: "Unknown Country" },
        { time: "14:24:03", event: "AUTH_FAIL", user: "admin@company.com", ip: "203.0.113.45", location: "Unknown Country" },
        { time: "14:25:12", event: "AUTH_SUCCESS", user: "admin@company.com", ip: "203.0.113.45", location: "Unknown Country" },
        { time: "14:25:30", event: "DATA_ACCESS", user: "admin@company.com", resource: "/customer_database", action: "EXPORT" },
        { time: "14:26:15", event: "LOGOUT", user: "admin@company.com", ip: "203.0.113.45" },
      ],
      questions: [
        {
          id: 1,
          question: "What type of attack is this?",
          options: ["Brute Force Attack", "SQL Injection", "Cross-Site Scripting (XSS)", "Man-in-the-Middle Attack"],
          correct: 0,
          explanation: "This is a brute force attack - multiple failed login attempts followed by a successful login indicates password guessing."
        },
        {
          id: 2,
          question: "Was the attacker successful in gaining access?",
          options: ["No, all attempts failed", "Yes, login succeeded at 14:25:12", "Cannot determine", "Partially successful"],
          correct: 1,
          explanation: "The logs show AUTH_SUCCESS at 14:25:12, indicating the attacker successfully logged in after multiple attempts."
        },
        {
          id: 3,
          question: "What action should be taken immediately?",
          options: [
            "Ignore it, probably nothing",
            "Disable account and force password reset",
            "Wait 24 hours to monitor",
            "Send an email to the user"
          ],
          correct: 1,
          explanation: "The account should be immediately disabled to prevent further unauthorized access, and a password reset should be enforced."
        },
        {
          id: 4,
          question: "What data may have been compromised?",
          options: [
            "No data was accessed",
            "System configuration files",
            "Customer database (exported at 14:25:30)",
            "Email archives"
          ],
          correct: 2,
          explanation: "The logs show a DATA_ACCESS event with an EXPORT action on /customer_database, indicating customer data was likely exfiltrated."
        }
      ]
    },
    {
      id: 2,
      title: "Ransomware Detection",
      difficulty: "Intermediate",
      description: "Multiple file encryption events detected. Investigate the ransomware infection origin.",
      briefing: "EDR alerts indicate rapid file modifications on workstation WS-2891. User jsmith@company.com reported files becoming inaccessible with .locked extension. Initial detection at 09:45 UTC.",
      logs: [
        { time: "09:43:22", event: "EMAIL_OPEN", user: "jsmith@company.com", subject: "Invoice_July_2024.pdf.exe", attachment: "true" },
        { time: "09:43:45", event: "PROCESS_START", user: "jsmith@company.com", process: "Invoice_July_2024.pdf.exe", hash: "a8f7d92c..." },
        { time: "09:44:01", event: "NETWORK_CONNECTION", process: "Invoice_July_2024.pdf.exe", dest_ip: "198.51.100.78", port: "443" },
        { time: "09:45:12", event: "FILE_MODIFY", file: "Documents/report.docx", new_ext: ".locked" },
        { time: "09:45:13", event: "FILE_MODIFY", file: "Documents/budget.xlsx", new_ext: ".locked" },
        { time: "09:45:15", event: "FILE_MODIFY", file: "Pictures/photo.jpg", new_ext: ".locked" },
        { time: "09:45:17", event: "FILE_CREATE", file: "Desktop/DECRYPT_INSTRUCTIONS.txt" },
        { time: "09:46:30", event: "NETWORK_SCAN", source: "WS-2891", ports: "445, 139, 3389" },
      ],
      questions: [
        {
          id: 1,
          question: "What was the initial infection vector?",
          options: [
            "Drive-by download from website",
            "Malicious email attachment",
            "USB drive",
            "Compromised software update"
          ],
          correct: 1,
          explanation: "The logs show the user opened an email with a suspicious .exe attachment disguised as a PDF, which is the initial infection vector."
        },
        {
          id: 2,
          question: "What indicator suggests this ransomware may spread laterally?",
          options: [
            "File encryption activities",
            "Network scan on ports 445, 139, 3389",
            "Email opening",
            "Process execution"
          ],
          correct: 1,
          explanation: "The network scan on SMB (445, 139) and RDP (3389) ports indicates the ransomware is attempting to find other vulnerable systems to infect."
        },
        {
          id: 3,
          question: "What is the most critical first response action?",
          options: [
            "Pay the ransom immediately",
            "Isolate WS-2891 from the network",
            "Restart the computer",
            "Run antivirus scan"
          ],
          correct: 1,
          explanation: "Immediately isolating the infected workstation prevents the ransomware from spreading to other systems on the network."
        },
        {
          id: 4,
          question: "What is the suspicious file hash identifier?",
          options: [
            "198.51.100.78",
            "a8f7d92c...",
            "WS-2891",
            ".locked"
          ],
          correct: 1,
          explanation: "The hash 'a8f7d92c...' is associated with the malicious executable and can be used for threat intelligence and blocking."
        }
      ]
    },
    {
      id: 3,
      title: "Insider Threat Investigation",
      difficulty: "Advanced",
      description: "Unusual data access patterns from internal user. Investigate potential data exfiltration.",
      briefing: "User account mchen@company.com shows abnormal data access patterns. Database logs indicate queries against sensitive tables outside business hours. The employee submitted resignation notice 3 days ago.",
      logs: [
        { time: "23:15:44", event: "VPN_CONNECT", user: "mchen@company.com", ip: "192.168.1.105", location: "Home" },
        { time: "23:17:12", event: "DB_QUERY", user: "mchen@company.com", table: "customer_contacts", rows: "12,847", action: "SELECT" },
        { time: "23:18:33", event: "DB_QUERY", user: "mchen@company.com", table: "product_roadmap", rows: "234", action: "SELECT" },
        { time: "23:19:01", event: "DB_QUERY", user: "mchen@company.com", table: "financial_projections", rows: "156", action: "SELECT" },
        { time: "23:21:45", event: "FILE_COPY", user: "mchen@company.com", source: "//fileserver/shared", dest: "USB_DRIVE_E", size: "2.4GB" },
        { time: "23:24:12", event: "CLOUD_UPLOAD", user: "mchen@company.com", service: "personal_dropbox", size: "2.4GB" },
        { time: "23:25:30", event: "BROWSER_HISTORY", user: "mchen@company.com", url: "competitor.com/careers" },
        { time: "23:27:08", event: "VPN_DISCONNECT", user: "mchen@company.com" },
      ],
      questions: [
        {
          id: 1,
          question: "What makes this activity suspicious?",
          options: [
            "VPN connection from home",
            "Accessing multiple sensitive tables after hours before resignation",
            "Using Dropbox",
            "Visiting career websites"
          ],
          correct: 1,
          explanation: "The combination of after-hours access to sensitive data, mass data extraction, and timing before resignation strongly indicates data theft."
        },
        {
          id: 2,
          question: "Approximately how much data was potentially exfiltrated?",
          options: [
            "156 MB",
            "234 GB",
            "2.4 GB",
            "12,847 KB"
          ],
          correct: 2,
          explanation: "The logs show 2.4GB copied to USB and uploaded to personal cloud storage, indicating this is the volume of data exfiltrated."
        },
        {
          id: 3,
          question: "What type of insider threat is this?",
          options: [
            "Accidental data exposure",
            "Malicious insider - data theft before departure",
            "Compromised credentials",
            "Legitimate business activity"
          ],
          correct: 1,
          explanation: "This is a classic departing employee data theft scenario - accessing sensitive data before leaving to take to a competitor."
        },
        {
          id: 4,
          question: "What evidence suggests the user may be joining a competitor?",
          options: [
            "VPN usage",
            "Database queries",
            "Browser history showing competitor.com/careers",
            "USB drive usage"
          ],
          correct: 2,
          explanation: "The browser history showing visits to a competitor's career page suggests the employee is likely joining a competing organization."
        }
      ]
    }
  ];

  // Additional scenarios / levels added to increase variety
  scenarios.push(
    {
      id: 4,
      title: "SQL Injection on Customer Portal",
      difficulty: "Intermediate",
      description: "Unexpected database errors and suspicious query parameters on the customer support portal.",
      briefing: "Customers report strange errors when searching order history. Web logs show requests containing SQL-like payloads to /search?order_id=",
      logs: [
        { time: "10:12:03", event: "HTTP_REQUEST", method: "GET", path: "/search?order_id=1' OR '1'='1", status: "500", user: "-" },
        { time: "10:12:04", event: "DB_ERROR", message: "syntax error near 'OR'", query: "SELECT * FROM orders WHERE id = '1' OR '1'='1'" },
        { time: "10:12:10", event: "DATA_DUMP", table: "orders", rows: "10234" }
      ],
      questions: [
        {
          id: 1,
          question: "What vulnerability is being exploited?",
          options: ["Cross-Site Scripting (XSS)", "SQL Injection", "CSRF", "Broken Authentication"],
          correct: 1,
          explanation: "The query parameter contains SQL metacharacters and causes DB errors and data dump - indicative of SQL injection."
        },
        {
          id: 2,
          question: "Which immediate mitigation would help prevent this class of attack?",
          options: ["Use prepared statements / parameterized queries", "Block all GET requests", "Disable database logging", "Use client-side input validation only"],
          correct: 0,
          explanation: "Prepared statements/parameterized queries prevent attacker-controlled input from being interpreted as SQL."
        },
        {
          id: 3,
          question: "What indicator in the logs suggests successful data exposure?",
          options: ["500 status code and DB_ERROR", "Normal 200 responses", "Presence of cookies", "TLS negotiation failure"],
          correct: 0,
          explanation: "The combination of a 500 error and DB_ERROR with a DATA_DUMP suggests the injection succeeded in exposing data."
        },
        {
          id: 4,
          question: "What follow-up action should be taken?",
          options: ["Ignore - false positive", "Sanitize inputs, rotate DB credentials, and review logs for exfiltration", "Shut down the webserver permanently", "Require users to change browsers"],
          correct: 1,
          explanation: "Sanitizing inputs and rotating credentials, plus investigating logs, are appropriate follow-ups."
        }
      ]
    },
    {
      id: 5,
      title: "Stored Cross-Site Scripting (XSS)",
      difficulty: "Beginner",
      description: "User-submitted content is rendered without proper escaping leading to script execution in other users' browsers.",
      briefing: "Several users report seeing pop-ups and account redirection after viewing forum posts. The forum accepts free-form posts without sanitization.",
      logs: [
        { time: "08:02:11", event: "POST_CREATE", user: "u123", path: "/forum/post/451", content: "<script>fetch('/session')</script>" },
        { time: "08:03:00", event: "BROWSER_ALERT", user: "u789", message: "You have been redirected" },
        { time: "08:04:12", event: "SESSION_LEAK", user: "u789", sessionId: "abc123" }
      ],
      questions: [
        { id: 1, question: "What type of vulnerability is present?", options: ["XSS", "SQLi", "Directory Traversal", "Open Redirect"], correct: 0, explanation: "Script tags in stored content executed in other users' browsers indicate XSS." },
        { id: 2, question: "Best defense against stored XSS?", options: ["Sanitize/encode output", "Disable JavaScript for all users", "Use basic auth", "Block POST requests"], correct: 0, explanation: "Encoding output and sanitization prevent injected script execution." },
        { id: 3, question: "Which log entry indicates exploit delivery?", options: ["POST_CREATE with script content", "BROWSER_ALERT", "SESSION_LEAK", "All of the above"], correct: 0, explanation: "The POST_CREATE entry containing script payload shows how the exploit was delivered." },
        { id: 4, question: "Which user should be notified immediately?", options: ["All forum users", "The user who posted the payload and site admins", "Only admins of unrelated services", "No one"], correct: 1, explanation: "Notify the poster (if compromised) and site admins to remove payload and remediate." }
      ]
    },
    {
      id: 6,
      title: "Phishing Campaign - Credential Harvesting",
      difficulty: "Intermediate",
      description: "Multiple employees report receiving convincing emails leading to a credential capture page.",
      briefing: "Several users clicked suspicious links in emails that mimic the company's SSO portal. Some users submitted credentials to the fake page.",
      logs: [
        { time: "11:00:05", event: "EMAIL_RECEIVED", user: "jdoe@company.com", subject: "Action required: Verify your account", from: "it-support@company.com" },
        { time: "11:01:10", event: "CLICKED_LINK", user: "jdoe@company.com", url: "http://accounts-company-verify.example/login" },
        { time: "11:02:30", event: "CREDENTIAL_SUBMIT", user: "jdoe@company.com", username: "jdoe", outcome: "SUCCESS" }
      ],
      questions: [
        { id: 1, question: "What is the primary threat here?", options: ["Phishing", "DDoS", "Malware", "Insider Threat"], correct: 0, explanation: "Employees submitting credentials to a fake page is classic phishing." },
        { id: 2, question: "Which detection would help identify the campaign?", options: ["URL reputation and email header analysis", "Disk encryption", "Physical badge logs", "Power usage"], correct: 0, explanation: "Email header and URL reputation checks can reveal phishing sources." },
        { id: 3, question: "Immediate response step?", options: ["Reset affected credentials and notify users", "Delete all emails older than 24h", "Ignore it", "Shut down corporate network"], correct: 0, explanation: "Resetting credentials and notifying impacted users reduces account takeover risk." },
        { id: 4, question: "Which control can prevent credential reuse on the attacker side?", options: ["Multi-factor Authentication (MFA)", "Longer passwords only", "IP whitelisting for all sites", "Disabling email"], correct: 0, explanation: "MFA prevents attackers from using harvested credentials alone to login." }
      ]
    },
    {
      id: 7,
      title: "Insecure File Upload - Webshell",
      difficulty: "Advanced",
      description: "A web application allowed an authenticated user to upload a file that resulted in remote code execution.",
      briefing: "An uploaded file named image.php was executed on the server. EDR shows a reverse shell connection shortly after.",
      logs: [
        { time: "02:22:11", event: "FILE_UPLOAD", user: "svc_user", filename: "image.php", content_type: "image/jpeg" },
        { time: "02:23:05", event: "PROCESS_START", process: "php image.php", user: "www-data" },
        { time: "02:23:20", event: "NETWORK_CONN", process: "php", dest_ip: "203.0.113.66", dest_port: "4444" }
      ],
      questions: [
        { id: 1, question: "What vulnerability was abused?", options: ["Insecure file upload allowing executable code", "SQL Injection", "XSS", "Open redirect"], correct: 0, explanation: "Uploading a PHP file that executed on the server is an insecure file upload leading to RCE." },
        { id: 2, question: "Which immediate step reduces further impact?", options: ["Remove the webshell, block the destination IP, and inspect for persistence", "Restart the webserver", "Disable user accounts permanently", "Do nothing"], correct: 0, explanation: "Removing the shell and blocking attacker infrastructure are key first steps." },
        { id: 3, question: "What secure design prevents this?", options: ["Validate and restrict allowed file types and store uploads outside webroot", "Allow any file type if authenticated", "Run all uploads as root", "Use FTP without validation"], correct: 0, explanation: "Restricting file types and keeping uploads out of webroot prevents execution." },
        { id: 4, question: "Which log entry shows the C2 connection?", options: ["NETWORK_CONN to 203.0.113.66:4444", "FILE_UPLOAD image.php", "PROCESS_START php image.php", "All of the above"], correct: 0, explanation: "The NETWORK_CONN entry shows the outbound connection to the attacker C2." }
      ]
    },
    {
      id: 8,
      title: "Supply Chain Compromise - Malicious Dependency",
      difficulty: "Advanced",
      description: "A third-party library inserted malicious code into builds, leading to a backdoor in production services.",
      briefing: "CI pipeline pulled a tainted package during build. Post-deploy telemetry shows unexpected outbound connections from a microservice.",
      logs: [
        { time: "04:10:00", event: "CI_PULL", repo: "npm://lib-utils@2.1.0", status: "OK" },
        { time: "04:12:45", event: "BUILD_STEP", step: "npm install", output: "installed lib-utils@2.1.0" },
        { time: "04:20:30", event: "DEPLOY", service: "orders-api", version: "1.4.2" },
        { time: "04:45:00", event: "NET_CONN", service: "orders-api", dest_ip: "198.51.100.99", dest_port: "8080" }
      ],
      questions: [
        { id: 1, question: "What is the likely root cause?", options: ["Malicious third-party dependency", "DDoS", "Expired certificate", "Insider threat in ops team"], correct: 0, explanation: "The tainted package pulled during CI indicates a supply chain compromise." },
        { id: 2, question: "Which process helps mitigate this risk?", options: ["Use dependency scanning and pin trusted versions", "Disable CI", "Allow anonymous packages", "Run without monitoring"], correct: 0, explanation: "Dependency scanning and pinning reduce supply chain risk." },
        { id: 3, question: "First response step?", options: ["Isolate the service and roll back to known-good build", "Reboot all servers", "Delete the repo", "Block all external traffic permanently"], correct: 0, explanation: "Isolate and roll back to a trusted build to stop malicious behavior." },
        { id: 4, question: "What telemetry indicates compromise?", options: ["Unexpected outbound connections after deploy", "Normal health checks", "Scheduled backups", "DNS lookups for internal domains"], correct: 0, explanation: "New outbound connections to unknown IPs after deployment indicate malicious activity." }
      ]
    }
  );

  const difficultyOptions = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const filteredScenarios = scenarios.filter(s => filter === 'All' || s.difficulty === filter);

  useEffect(() => {
    let timer;
    if (gameState === 'playing' && timeLeft > 0 && !showResults) {
      timer = setInterval(() => {
        setTimeLeft(prev => Math.max(0, prev - 1));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, showResults]);

  const startScenario = (scenario) => {
    setCurrentScenario(scenario);
    setCurrentQuestion(0);
    setAnswers({});
    setScore(0);
    setTimeLeft(600);
    setShowResults(false);
    setSelectedLog(null);
    setGameState('playing');
  };

  const submitAnswer = (questionId, selectedOption) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: selectedOption
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < currentScenario.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    let correct = 0;
    currentScenario.questions.forEach(q => {
      if (answers[q.id] === q.correct) {
        correct++;
      }
    });
    const timeBonus = Math.floor(timeLeft / 10);
    setScore(correct * 25 + timeBonus);
    setShowResults(true);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty) => {
    if (difficulty === 'Beginner') return 'text-green-400';
    if (difficulty === 'Intermediate') return 'text-yellow-400';
    if (difficulty === 'Advanced') return 'text-red-400';
    return 'text-gray-400';
  };

  if (gameState === 'menu') {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Shield className="w-16 h-16 text-cyan-400 mr-4" />
              <h1 className="text-5xl font-bold">CyberSOC Analyst</h1>
            </div>
            <p className="text-xl text-slate-400">Incident Investigation Training</p>
          </div>

          <div className="flex items-center justify-center space-x-2 mb-6">
            {difficultyOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`px-3 py-1 rounded text-sm font-semibold transition-all ${filter === opt ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
                {opt}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {filteredScenarios.map(scenario => (
              <div key={scenario.id} className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-cyan-500 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-cyan-400">{scenario.title}</h3>
                  <span className={`text-sm font-semibold ${getDifficultyColor(scenario.difficulty)}`}>
                    {scenario.difficulty}
                  </span>
                </div>
                <p className="text-slate-400 text-sm mb-4">{scenario.description}</p>
                <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                  <span className="flex items-center">
                    <Database className="w-4 h-4 mr-1" />
                    {scenario.logs.length} logs
                  </span>
                  <span className="flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-1" />
                    {scenario.questions.length} questions
                  </span>
                </div>
                <button
                  onClick={() => startScenario(scenario)}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-2 rounded transition-all"
                >
                  Begin Investigation
                </button>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">How It Works</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center mb-2">
                  <Search className="w-5 h-5 text-cyan-400 mr-2" />
                  <h4 className="font-semibold">Analyze Logs</h4>
                </div>
                <p className="text-slate-400 text-sm">Review security logs and identify suspicious patterns.</p>
              </div>
              <div>
                <div className="flex items-center mb-2">
                  <Activity className="w-5 h-5 text-cyan-400 mr-2" />
                  <h4 className="font-semibold">Answer Questions</h4>
                </div>
                <p className="text-slate-400 text-sm">Demonstrate analysis skills with scenario questions.</p>
              </div>
              <div>
                <div className="flex items-center mb-2">
                  <Award className="w-5 h-5 text-cyan-400 mr-2" />
                  <h4 className="font-semibold">Get Scored</h4>
                </div>
                <p className="text-slate-400 text-sm">Earn points and receive detailed explanations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'playing' && !showResults) {
    const question = currentScenario.questions[currentQuestion];
    
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <div className="bg-slate-900 border-b border-slate-800 p-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center">
              <Shield className="w-6 h-6 text-cyan-400 mr-3" />
              <div>
                <h2 className="font-bold text-lg">{currentScenario.title}</h2>
                <p className="text-sm text-slate-400">{currentScenario.difficulty}</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-yellow-400 mr-2" />
                <span className={`font-mono text-lg ${timeLeft < 60 ? 'text-red-400' : 'text-white'}`}>
                  {formatTime(timeLeft)}
                </span>
              </div>
              <button
                onClick={() => {
                  setGameState('menu');
                  setCurrentScenario(null);
                }}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Exit
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                <div className="flex items-center mb-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
                  <h3 className="font-bold text-lg">Incident Briefing</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{currentScenario.briefing}</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <Database className="w-5 h-5 text-cyan-400 mr-2" />
                    <h3 className="font-bold text-lg">Security Logs</h3>
                  </div>
                  <span className="text-xs text-slate-500">{currentScenario.logs.length} entries</span>
                </div>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {currentScenario.logs.map((log, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedLog(idx)}
                      className={`bg-slate-800 border rounded p-3 text-xs font-mono cursor-pointer transition-all ${
                        selectedLog === idx ? 'border-cyan-500 bg-slate-700' : 'border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <span className="text-slate-400">{log.time}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          log.event.includes('FAIL') || log.event.includes('MODIFY') ? 'bg-red-900 text-red-200' :
                          log.event.includes('SUCCESS') ? 'bg-yellow-900 text-yellow-200' :
                          'bg-blue-900 text-blue-200'
                        }`}>
                          {log.event}
                        </span>
                      </div>
                      <div className="text-slate-300 space-y-0.5">
                        {Object.entries(log).map(([key, value]) => {
                          if (key !== 'time' && key !== 'event') {
                            return (
                              <div key={key}>
                                <span className="text-slate-500">{key}:</span> {value}
                              </div>
                            );
                          }
                          return null;
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg">Question {currentQuestion + 1} of {currentScenario.questions.length}</h3>
                  <div className="flex space-x-1">
                    {currentScenario.questions.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-2 h-2 rounded-full ${
                          idx === currentQuestion ? 'bg-cyan-400' :
                          answers[currentScenario.questions[idx].id] !== undefined ? 'bg-slate-600' :
                          'bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-lg text-slate-200 mb-6">{question.question}</p>

                <div className="space-y-3">
                  {question.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => submitAnswer(question.id, idx)}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                        answers[question.id] === idx
                          ? 'border-cyan-500 bg-cyan-950'
                          : 'border-slate-700 bg-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                          answers[question.id] === idx ? 'border-cyan-400 bg-cyan-500' : 'border-slate-600'
                        }`}>
                          {answers[question.id] === idx && (
                            <CheckCircle className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <span className="text-slate-200">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-6 border-t border-slate-800">
                <button
                  onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                  disabled={currentQuestion === 0}
                  className="px-6 py-2 bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-all"
                >
                  Previous
                </button>
                <button
                  onClick={nextQuestion}
                  disabled={answers[question.id] === undefined}
                  className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-all font-semibold"
                >
                  {currentQuestion === currentScenario.questions.length - 1 ? 'Submit' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const totalQuestions = currentScenario.questions.length;
    const correctAnswers = currentScenario.questions.filter(q => answers[q.id] === q.correct).length;
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);

    return (
      <div className="min-h-screen bg-slate-950 text-white p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-slate-900 rounded-full mb-4">
              {percentage >= 75 ? (
                <CheckCircle className="w-16 h-16 text-green-400" />
              ) : percentage >= 50 ? (
                <AlertTriangle className="w-16 h-16 text-yellow-400" />
              ) : (
                <XCircle className="w-16 h-16 text-red-400" />
              )}
            </div>
            <h2 className="text-4xl font-bold mb-2">Investigation Complete</h2>
            <p className="text-slate-400">{currentScenario.title}</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-8 mb-8">
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-cyan-400 mb-2">{score}</div>
                <div className="text-slate-400 text-sm">Total Score</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">{correctAnswers}/{totalQuestions}</div>
                <div className="text-slate-400 text-sm">Correct</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">{percentage}%</div>
                <div className="text-slate-400 text-sm">Accuracy</div>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="text-2xl font-bold mb-4">Answer Review</h3>
            {currentScenario.questions.map((q) => {
                const isCorrect = answers[q.id] === q.correct;
              return (
                <div key={q.id} className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                  <div className="flex items-start mb-3">
                    {isCorrect ? (
                      <CheckCircle className="w-6 h-6 text-green-400 mr-3 flex-shrink-0 mt-1" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-400 mr-3 flex-shrink-0 mt-1" />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-lg mb-2">{q.question}</p>
                      <div className="space-y-2">
                        <div className={`p-3 rounded ${isCorrect ? 'bg-green-900/30' : 'bg-red-900/30'}`}>
                          <span className="text-sm text-slate-400">Your answer: </span>
                          <span className={isCorrect ? 'text-green-300' : 'text-red-300'}>
                            {q.options[answers[q.id]]}
                          </span>
                        </div>
                        {!isCorrect && (
                          <div className="p-3 rounded bg-green-900/30">
                            <span className="text-sm text-slate-400">Correct answer: </span>
                            <span className="text-green-300">{q.options[q.correct]}</span>
                          </div>
                        )}
                      </div>
                      <div className="mt-3 p-3 bg-slate-800 rounded">
                        <p className="text-sm text-slate-300">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={() => startScenario(currentScenario)}
              className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded transition-all"
            >
              Retry Scenario
            </button>
            <button
              onClick={() => setGameState('menu')}
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded transition-all"
            >
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default CyberSOCAnalyst;