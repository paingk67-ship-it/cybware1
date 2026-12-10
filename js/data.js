/* CONTENT: edit this file to add articles or quizzes. No HTML changes needed.
   Article: { id, title, summary, minutes, body: [paragraphs], tips: [short tips] }
   Quiz:    { id, title, article, questions: [{ q, options: [..], answer: indexOfCorrect, why }] } */
const ARTICLES = [
  { id: "phishing", title: "Spotting Phishing Emails", minutes: 3,
    summary: "Phishing tricks you into giving away passwords or money. Learn the warning signs.",
    body: [
      "Phishing is a message that pretends to come from a trusted sender, such as a bank, a school or a delivery company, to make you click a link, open a file or share a secret.",
      "Attackers rely on urgency and fear: \"Your account will be closed in 24 hours.\" Slow down whenever a message pressures you to act immediately.",
      "Check the sender address, not just the display name. Hover over links to see the real destination before you click, and be careful with unexpected attachments."
    ],
    tips: ["Never share passwords or one-time codes by email, chat or phone.", "Go to the official site by typing the address yourself.", "Report suspicious messages to your IT team or email provider."] },
  { id: "passwords", title: "Passwords and Multi-Factor Authentication", minutes: 3,
    summary: "Strong, unique passwords plus a second factor stop most account takeovers.",
    body: [
      "Long passwords are harder to guess than short complex ones. A passphrase made of several unrelated words is strong and easier to remember.",
      "Never reuse a password. When one site is breached, attackers try the same email and password on other services, which is called credential stuffing.",
      "Multi-factor authentication (MFA) adds a second proof, such as an authenticator app code or a security key. Even if your password leaks, the attacker still needs that second factor."
    ],
    tips: ["Use a password manager to create and store unique passwords.", "Turn on MFA for email, banking and social accounts.", "Prefer authenticator apps or security keys over SMS codes when possible."] },
  { id: "wifi", title: "Staying Safe on Public Wi-Fi", minutes: 3,
    summary: "Open networks can be watched or faked. Know the risks and the simple defences.",
    body: [
      "On an open Wi-Fi network, other people on the same network may be able to observe unencrypted traffic. Attackers can also create an \"evil twin\", a fake hotspot with a believable name like the cafe's.",
      "HTTPS encrypts traffic between your browser and a website, so check for the lock icon and avoid entering passwords on pages that use plain HTTP.",
      "A VPN encrypts your traffic between your device and the VPN server. It helps on untrusted networks, but it does not stop phishing or malware."
    ],
    tips: ["Confirm the exact network name with staff before connecting.", "Use your phone's hotspot for sensitive tasks.", "Turn off automatic connection to open networks."] },
  { id: "updates", title: "Malware and Software Updates", minutes: 3,
    summary: "Malware spreads through bad downloads and old software. Updates close the holes.",
    body: [
      "Malware is software designed to harm or spy on you. Examples include viruses, spyware and ransomware, which locks your files and demands payment.",
      "Many infections use known vulnerabilities that already have fixes. Installing updates for your operating system, browser and apps closes those holes.",
      "Only install software from official sources, and keep regular backups. A backup stored offline or in a separate account is often the best defence against ransomware."
    ],
    tips: ["Enable automatic updates.", "Avoid pirated software and unknown browser extensions.", "Follow the 3-2-1 backup idea: three copies, two media types, one offsite."] }
];

const QUIZZES = [
  { id: "phishing", title: "Phishing Check", article: "phishing", questions: [
    { q: "An email says your account closes in 24 hours unless you click a link. What is the best first step?", options: ["Click quickly to save the account", "Go to the official site by typing the address yourself", "Reply with your password", "Forward it to friends"], answer: 1, why: "Urgency is a classic phishing tactic. Use a trusted path to the real site." },
    { q: "What should you check besides the sender's display name?", options: ["The email font", "The actual sender address and link destinations", "The time it was sent", "The number of emojis"], answer: 1, why: "Display names are easy to fake. The real address and link target show more." },
    { q: "A colleague's email has an unexpected attachment. What is safest?", options: ["Open it to see", "Confirm with them using another channel", "Delete your antivirus", "Enable macros"], answer: 1, why: "Their account might be compromised. Verify through a separate channel." },
    { q: "Which should you NEVER share by email or chat?", options: ["Meeting time", "One-time login codes", "Your public job title", "A website address"], answer: 1, why: "One-time codes prove it is you. Anyone asking for them is likely an attacker." }
  ]},
  { id: "passwords", title: "Passwords and MFA", article: "passwords", questions: [
    { q: "Which password is generally strongest?", options: ["P@ssw0rd1", "A long passphrase of unrelated words", "Your birthday", "qwerty123"], answer: 1, why: "Length matters most, and unrelated words are hard to guess." },
    { q: "Why is reusing passwords risky?", options: ["It slows your computer", "One breach can unlock your other accounts", "Websites forbid it", "It deletes old passwords"], answer: 1, why: "Attackers try leaked credentials on other sites (credential stuffing)." },
    { q: "What does MFA add?", options: ["A second proof of identity", "A faster login", "A longer password", "Free storage"], answer: 0, why: "A second factor protects you even if the password leaks." },
    { q: "What is a good way to manage many unique passwords?", options: ["A sticky note on the monitor", "A reputable password manager", "One password with numbers added", "Saving them in a public document"], answer: 1, why: "Password managers create and store unique passwords securely." }
  ]},
  { id: "wifi", title: "Public Wi-Fi Safety", article: "wifi", questions: [
    { q: "What is an \"evil twin\" hotspot?", options: ["A faster router", "A fake hotspot imitating a real one", "A backup network", "A VPN type"], answer: 1, why: "Attackers copy a trusted network name to capture traffic." },
    { q: "What does HTTPS provide?", options: ["Encrypted traffic between browser and website", "A guarantee the site is honest", "Free internet", "Protection from all malware"], answer: 0, why: "HTTPS encrypts the connection, but a phishing site can also use HTTPS." },
    { q: "Which is safest for banking while travelling?", options: ["Open cafe Wi-Fi", "Your phone's mobile hotspot", "Any network with a strong signal", "A hotspot named FREE_WIFI"], answer: 1, why: "A private mobile connection avoids sharing a network with strangers." },
    { q: "What does a VPN NOT do?", options: ["Encrypt traffic to the VPN server", "Hide traffic from the local network", "Stop you from falling for phishing", "Help on untrusted networks"], answer: 2, why: "A VPN protects the connection, not your decisions." }
  ]},
  { id: "updates", title: "Malware and Updates", article: "updates", questions: [
    { q: "What does ransomware do?", options: ["Speeds up your PC", "Locks files and demands payment", "Blocks ads", "Updates your software"], answer: 1, why: "Ransomware encrypts files and asks for a ransom." },
    { q: "Why install software updates promptly?", options: ["They fix known vulnerabilities", "They always add games", "They delete old files", "They are required by law"], answer: 0, why: "Attackers exploit holes that updates already fix." },
    { q: "Where should you download software from?", options: ["Any link in a pop-up", "Official sources and app stores", "A friend's USB drive", "Random forums"], answer: 1, why: "Unofficial downloads often bundle malware." },
    { q: "What is the best protection against ransomware data loss?", options: ["Paying quickly", "Regular offline or separate backups", "Renaming files", "Turning off updates"], answer: 1, why: "Good backups let you restore without paying." }
  ]}
];

/* ===== Funny extras ===== */
const GOOD = ["Nailed it.", "Big brain energy.", "Hackers hate this one trick.", "Your firewall is proud of you."];
const BAD = ["Oof.", "Somewhere, a hacker just smiled.", "Plot twist: no.", "That is why we practise."];
const JOKES = {
  phishing: "If a prince emails you about money, he is not a prince.",
  passwords: "Your password is not 'password123'. Please. We are begging.",
  wifi: "Free Wi-Fi called 'FREE_WIFI_REAL' is probably not real.",
  updates: "'Remind me tomorrow' has been clicked 400 times. Update now."
};
const LEVELS = ["Easily Phished", "Suspicious Intern", "Firewall Apprentice", "Cyber Ninja", "Unhackable (almost)"];

/* Phish or Legit? { from, text, phish: true/false, why } */
const PHISH = [
  { from: "support@paypa1-security.com", text: "Your account is LIMITED! Verify within 24 hours at paypa1-secure-login.com", phish: true, why: "Look at 'paypa1' with a number one. Fake domain plus a deadline." },
  { from: "notifications@github.com", text: "A new SSH key was added to your account. If this was you, no action is needed.", phish: false, why: "No link, no pressure. If unsure, check your settings by typing the site yourself." },
  { from: "Prince Kwame", text: "I have $4.5 million to share with you. Reply with your bank details.", phish: true, why: "The classic advance-fee scam. No prince. No millions." },
  { from: "it-helpdesk@uni-support.xyz", text: "Your password expires today. Log in at http://uni-it-helpdesk.xyz to keep it.", phish: true, why: "Odd domain, plain HTTP and urgency. Your real IT team uses its official site." },
  { from: "Your friend (text)", text: "OMG is this you in this video?? bit.ly/3xQvLk", phish: true, why: "Shortened link plus curiosity bait. Ask your friend another way first." },
  { from: "delivery-notice@parcel-fee.top", text: "Your parcel is held. Pay a 1.99 fee to release it.", phish: true, why: "Tiny fee scams steal card details. Check the courier's official app." },
  { from: "Team calendar", text: "Team lunch on Friday at 12:00. See the invite in your calendar app.", phish: false, why: "No link to click and no secrets requested. Open your own calendar." },
  { from: "Your bank", text: "Your statement is ready. Sign in through our app. We never ask for your PIN.", phish: false, why: "Points you to the official app and asks for nothing." },
  { from: "Your boss (personal email)", text: "Urgent! Buy 5 gift cards and send me the codes. I'm in a meeting.", phish: true, why: "Gift card requests plus urgency are a famous scam. Call your boss." },
  { from: "Streaming service", text: "Your password was changed. If this wasn't you, open the app and reset it.", phish: false, why: "Sends you to the app, not a link. Still change it if it was not you." }
];
