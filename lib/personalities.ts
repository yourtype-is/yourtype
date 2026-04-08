export interface Personality {
  type: string;
  name: string;
  tagline: string;
  description: string;
  strengths: string[];
  challenges: string[];
  accent: string;
  famous: string[];
}

export const personalities: Record<string, Personality> = {
  INTJ: {
    type: "INTJ",
    name: "The Architect",
    tagline: "Visionary. Strategic. Relentless.",
    description:
      "You see the world not as it is, but as it could be — and you have the drive to make it so. INTJs combine rare strategic clarity with an iron will, building systems and plans that others only dream of. Independent and intensely private, you hold yourself to impossibly high standards.",
    strengths: ["Strategic long-term thinking", "Fierce independence", "Intellectual depth"],
    challenges: ["Can seem cold or distant", "Impatient with inefficiency", "Struggles to delegate"],
    accent: "#7B68EE",
    famous: ["Elon Musk", "Nikola Tesla", "Friedrich Nietzsche"],
  },
  INTP: {
    type: "INTP",
    name: "The Thinker",
    tagline: "Analytical. Inventive. Insatiably curious.",
    description:
      "Your mind is a never-ending engine of ideas. INTPs are fascinated by systems, theories, and the hidden rules that govern everything — and they love nothing more than dismantling a flawed idea to rebuild something better. Quiet on the outside, endlessly active within.",
    strengths: ["Original thinking", "Logical precision", "Deep intellectual curiosity"],
    challenges: ["Second-guesses everything", "Struggles with routine", "Can be absent-minded"],
    accent: "#4FC3F7",
    famous: ["Albert Einstein", "Bill Gates", "Charles Darwin"],
  },
  ENTJ: {
    type: "ENTJ",
    name: "The Commander",
    tagline: "Bold. Decisive. Built to lead.",
    description:
      "You don't follow paths — you build them. ENTJs are natural-born leaders with an extraordinary capacity for strategic thinking and an unshakeable desire to turn vision into reality. Charismatic and driven, you gather people and resources around a goal and make it happen.",
    strengths: ["Natural leadership", "Strategic decisiveness", "High-achieving drive"],
    challenges: ["Can be domineering", "Low tolerance for incompetence", "Struggles to slow down"],
    accent: "#EF5350",
    famous: ["Steve Jobs", "Napoleon Bonaparte", "Margaret Thatcher"],
  },
  ENTP: {
    type: "ENTP",
    name: "The Debater",
    tagline: "Clever. Contrarian. Endlessly interesting.",
    description:
      "You love a good argument — not to win, but to find the truth. ENTPs thrive on challenging assumptions, exploring contradictions, and generating wild new possibilities. Quick-witted and endlessly curious, you see every conversation as a chance to learn or sharpen an idea.",
    strengths: ["Quick thinking", "Comfort with complexity", "Infectious energy"],
    challenges: ["Can argue for sport", "Struggles to follow through", "Easily bored"],
    accent: "#FF9800",
    famous: ["Mark Twain", "Leonardo da Vinci", "Socrates"],
  },
  INFJ: {
    type: "INFJ",
    name: "The Advocate",
    tagline: "Idealistic. Insightful. Quietly powerful.",
    description:
      "You carry a rare combination of deep empathy and unyielding conviction. INFJs see through surface behavior to the core of what drives people — and they use that insight to make a meaningful difference. You hold a private vision of a better world and dedicate yourself to it.",
    strengths: ["Deep empathy", "Long-range vision", "Unwavering integrity"],
    challenges: ["Sets impossibly high standards", "Absorbs others' emotions", "Overly private"],
    accent: "#AB47BC",
    famous: ["Martin Luther King Jr.", "Nelson Mandela", "Carl Jung"],
  },
  INFP: {
    type: "INFP",
    name: "The Mediator",
    tagline: "Poetic. Idealistic. Fiercely genuine.",
    description:
      "You see the world through a lens of meaning and possibility. INFPs are guided by a strong inner moral compass and a deep desire for authentic connection. You feel things intensely and bring a rare creativity and compassion to everything you do.",
    strengths: ["Authentic self-expression", "Deep empathy", "Creative imagination"],
    challenges: ["Takes criticism personally", "Can be overly idealistic", "Avoids conflict"],
    accent: "#66BB6A",
    famous: ["J.R.R. Tolkien", "William Shakespeare", "Audrey Hepburn"],
  },
  ENFJ: {
    type: "ENFJ",
    name: "The Protagonist",
    tagline: "Charismatic. Inspiring. Born to uplift.",
    description:
      "People naturally gravitate toward you — not because you demand it, but because you make them feel seen. ENFJs are gifted communicators and natural leaders who are most alive when helping others grow. You carry both warmth and conviction in equal measure.",
    strengths: ["Natural charisma", "Deep care for others", "Inspires action in people"],
    challenges: ["Over-invests in others", "Struggles to say no", "Sensitive to criticism"],
    accent: "#FFA726",
    famous: ["Barack Obama", "Oprah Winfrey", "Nelson Mandela"],
  },
  ENFP: {
    type: "ENFP",
    name: "The Campaigner",
    tagline: "Enthusiastic. Creative. Infectiously alive.",
    description:
      "You see possibility everywhere and can't help but share it. ENFPs bring energy, curiosity, and genuine warmth to every room they enter. You connect ideas and people in surprising ways, and your enthusiasm has a way of making others believe in what's possible too.",
    strengths: ["Creative vision", "Genuine enthusiasm", "Connects deeply with others"],
    challenges: ["Struggles with follow-through", "Easily distracted by new ideas", "Overthinks feelings"],
    accent: "#26C6DA",
    famous: ["Robin Williams", "Walt Disney", "Mark Twain"],
  },
  ISTJ: {
    type: "ISTJ",
    name: "The Logistician",
    tagline: "Reliable. Principled. Built to last.",
    description:
      "You are the bedrock people build on. ISTJs bring integrity, precision, and a quiet sense of duty to everything they do. You don't make promises you can't keep — and you always keep them. Grounded and methodical, you get the real work done while others talk.",
    strengths: ["Unfailing reliability", "Attention to detail", "Strong sense of duty"],
    challenges: ["Resistant to change", "Can be rigid", "Struggles to express emotions"],
    accent: "#78909C",
    famous: ["George Washington", "Warren Buffett", "Angela Merkel"],
  },
  ISFJ: {
    type: "ISFJ",
    name: "The Defender",
    tagline: "Warm. Devoted. Quietly extraordinary.",
    description:
      "You show up for people in ways they don't even realize until you're gone. ISFJs are caring, patient, and deeply loyal — remembering the small details that make others feel loved. Your strength is hidden in the consistency and warmth you bring to every relationship.",
    strengths: ["Devoted loyalty", "Practical care for others", "Incredible attention to detail"],
    challenges: ["Neglects own needs", "Struggles to ask for help", "Dislikes conflict"],
    accent: "#81C784",
    famous: ["Mother Teresa", "Rosa Parks", "Beyoncé"],
  },
  ESTJ: {
    type: "ESTJ",
    name: "The Executive",
    tagline: "Organized. Direct. Unapologetically effective.",
    description:
      "You bring order to chaos — and you enjoy doing it. ESTJs are the people who step up when leadership is needed and follow through when others give up. Practical, decisive, and direct, you hold people to high standards because you believe in doing things right.",
    strengths: ["Exceptional organization", "Strong leadership", "Delivers on commitments"],
    challenges: ["Can be inflexible", "Struggles with ambiguity", "Can come across as bossy"],
    accent: "#EF6C00",
    famous: ["Michelle Obama", "Henry Ford", "Sonia Sotomayor"],
  },
  ESFJ: {
    type: "ESFJ",
    name: "The Consul",
    tagline: "Caring. Social. The glue that holds it together.",
    description:
      "You make people feel like they belong. ESFJs are warm, attentive, and genuinely invested in the wellbeing of those around them. You remember what matters to people and act on it — creating harmony and connection wherever you go.",
    strengths: ["Creates harmony and community", "Genuinely caring", "Reliable and supportive"],
    challenges: ["Seeks validation too much", "Dislikes conflict or criticism", "Can be overly selfless"],
    accent: "#F06292",
    famous: ["Taylor Swift", "Bill Clinton", "Jennifer Lopez"],
  },
  ISTP: {
    type: "ISTP",
    name: "The Virtuoso",
    tagline: "Calm. Skilled. Cool under pressure.",
    description:
      "You understand how things work — and you're not afraid to take them apart to find out. ISTPs are quiet observers who spring into action when it counts, bringing a rare combination of analytical precision and physical competence. You solve problems in real time, without drama.",
    strengths: ["Exceptional problem-solving", "Cool under pressure", "Highly adaptable"],
    challenges: ["Emotionally reserved", "Can be unpredictable", "Gets bored without challenge"],
    accent: "#26A69A",
    famous: ["Clint Eastwood", "Michael Jordan", "Steve Jobs"],
  },
  ISFP: {
    type: "ISFP",
    name: "The Adventurer",
    tagline: "Gentle. Artistic. Present in every moment.",
    description:
      "You experience the world with all five senses and find beauty where others miss it. ISFPs are quiet, kind, and fiercely authentic — guided by a deep sense of personal values they rarely announce but never compromise. Life, for you, is something to be felt.",
    strengths: ["Genuine kindness", "Strong aesthetic sense", "Lives fully in the moment"],
    challenges: ["Avoids conflict to a fault", "Struggles with long-term planning", "Overly self-critical"],
    accent: "#D4E157",
    famous: ["Frida Kahlo", "Michael Jackson", "Lana Del Rey"],
  },
  ESTP: {
    type: "ESTP",
    name: "The Entrepreneur",
    tagline: "Bold. Action-first. Magnetic.",
    description:
      "You thrive in the arena. ESTPs are energetic, perceptive, and fearless — they act fast, read the room perfectly, and find a way to win. You don't overthink, you move. And when the stakes are highest, you tend to be at your best.",
    strengths: ["Reads people and situations instantly", "Bold decisiveness", "Thrives under pressure"],
    challenges: ["Impatient with theory and planning", "Can take unnecessary risks", "Avoids deep reflection"],
    accent: "#FF5722",
    famous: ["Donald Trump", "Ernest Hemingway", "Madonna"],
  },
  ESFP: {
    type: "ESFP",
    name: "The Entertainer",
    tagline: "Spontaneous. Vibrant. Wonderfully alive.",
    description:
      "You are the energy in the room — and you love that. ESFPs live for connection, excitement, and the joy of the moment. Warm, enthusiastic, and naturally entertaining, you bring people together through laughter and genuine presence. Life, for you, is meant to be celebrated.",
    strengths: ["Infectious enthusiasm", "Natural connector", "Spontaneous and fun"],
    challenges: ["Avoids difficult conversations", "Easily bored by routine", "Struggles with long-term planning"],
    accent: "#FFCA28",
    famous: ["Adele", "Marilyn Monroe", "Will Smith"],
  },
};
