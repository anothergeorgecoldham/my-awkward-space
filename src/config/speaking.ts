export const biographies = {
  Short: "George Coldham is a Cloud Solution Architect at Microsoft and founder of Global Security Community. Based in Perth, he uses live demos and hands-on experiments to explore what we trust when we sign in, write software or let AI agents act on our behalf.",
  Full: `George Coldham is a Cloud Solution Architect at Microsoft, international speaker, educator and founder of Global Security Community. He helps enterprise and public sector teams protect digital identities and decide how much authority to give AI systems.

George likes to test security assumptions by building things. He’s turned a tiny microcontroller into a working passkey authenticator, built tools that use AI to review code and explored what happens when a coding agent follows instructions it should have ignored.

His talks combine live demonstrations and storytelling with a question teams can take back to work. When software acts on our behalf, how do we know it stayed within the authority we gave it?

Based in Perth, Australia, George leads the Perth Microsoft Security Meetup. He believes security should make sense to the people who have to use it.`,
};

export const tracks = [
  { name: "Securing AI and autonomous agents", ids: [190648, 190661, 190645, 137894] },
  { name: "Identity, authentication and trust", ids: [190649, 190657, 190643] },
  { name: "Secure engineering and human behaviour", ids: [190647, 190650, 190652] },
];

export const audience: Record<number, string> = {
  190648: "Developers · Intermediate · Live demo · 30 min",
  190661: "Engineering and security teams · Intermediate · Demo",
  190645: "AI engineers · Advanced",
  137894: "Developers and architects · Intermediate",
  190649: "General audience · Introductory",
  190657: "Identity and hardware teams · Technical demo · 30 min",
  190643: "Security teams · Intermediate",
  190647: "Engineering leads · Introductory · 10 min",
  190650: "Software engineers · Intermediate",
  190652: "Security operations and leadership · Introductory",
  93493: "Developer teams · Introductory",
  93497: "General audience · Introductory",
};
export const withMichelle = [190661, 190645, 190650];

export const appearances = [
  ["13 Nov 2026", "BSides Perth", "Building a tiny passkey authenticator", "Slides and demo", "https://github.com/anothergeorgecoldham/bsidesperth2026"],
  ["Nov 2026", "PyCon AU · Brisbane", "Authentication for Humans", "Visual essay", "https://anothergeorgecoldham.github.io/pyconau-passkeys/"],
  ["3 Oct 2026", "DDD Perth", "Authentication for Humans", "Audience guide", "https://anothergeorgecoldham.github.io/ddd-perth-2026/"],
  ["26 Jun 2026", "AgentCon Perth", "From Demo to Trusted Agent", "SpeakerOps project", "https://github.com/anothergeorgecoldham/SpeakerOps-Cli"],
  ["2 May 2026", "AgentCamp Perth", "Prompts Are Code Now. Where Is Your SDLC?", "Related article", "/blog/secure-by-design-cli-ai-coding-agents/"],
];
