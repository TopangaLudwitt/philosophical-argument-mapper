export const CLASSIC_ARGUMENTS = [
  {
    id: 'cogito',
    name: "Descartes' Cogito",
    author: 'René Descartes (1641)',
    text: "I can doubt everything about the external world. I can doubt my body exists. But I cannot doubt that I am thinking, because doubting is itself a form of thinking. Therefore, I think, therefore I am.",
    premises: [
      "I can systematically doubt all my beliefs about the external world",
      "Doubting is itself an act of thinking",
      "If I am thinking, then something must exist that is doing the thinking"
    ],
    conclusion: "I exist as a thinking thing (cogito ergo sum)"
  },
  {
    id: 'ontological',
    name: "Anselm's Ontological Argument",
    author: 'St. Anselm of Canterbury (1078)',
    text: "God is defined as the greatest conceivable being. A being that exists in reality is greater than one that exists only in the mind. If God existed only in the mind, we could conceive of a greater being — one that also exists in reality. Therefore, God must exist in reality.",
    premises: [
      "God is defined as the being than which nothing greater can be conceived",
      "Existence in reality is greater than existence in the understanding alone",
      "If God existed only in the understanding, a greater being could be conceived (one that also exists in reality)",
      "But nothing greater than God can be conceived (by definition)"
    ],
    conclusion: "God must exist in reality, not merely in the understanding"
  },
  {
    id: 'trolley',
    name: "The Trolley Problem (Utilitarian)",
    author: 'Philippa Foot (1967)',
    text: "A trolley is heading toward five people. You can pull a lever to divert it to another track where it will kill one person. The morally correct action is to pull the lever, because saving five lives at the cost of one produces the greatest good for the greatest number.",
    premises: [
      "A trolley will kill five people unless diverted",
      "Diverting the trolley will kill one person but save five",
      "The morally correct action is the one that maximizes overall well-being",
      "Saving five lives produces more well-being than saving one life"
    ],
    conclusion: "You should pull the lever to divert the trolley"
  },
  {
    id: 'cave',
    name: "Plato's Allegory of the Cave",
    author: 'Plato (c. 375 BCE)',
    text: "Prisoners chained in a cave see only shadows on a wall and believe these shadows are reality. If freed, a prisoner would initially be blinded by sunlight but would eventually perceive true reality. The shadows represent sensory experience; the sun represents the Form of the Good. Therefore, true knowledge comes from understanding the Forms, not from sensory perception.",
    premises: [
      "Prisoners who see only shadows mistake them for the whole of reality",
      "When exposed to actual objects and light, the prisoner realizes shadows were mere representations",
      "Sensory experience is analogous to seeing shadows — it provides only appearances",
      "The Forms (ideal abstractions) are the source of true reality, as sunlight is the source of visibility"
    ],
    conclusion: "True knowledge comes from philosophical reasoning about Forms, not from sensory experience alone"
  },
  {
    id: 'evil-demon',
    name: "The Evil Demon Hypothesis",
    author: 'René Descartes (1641)',
    text: "Suppose an all-powerful evil demon is deceiving me about everything I perceive. All my sensory experiences could be illusions created by this demon. Since I cannot rule out this possibility, I cannot be certain about any knowledge derived from my senses.",
    premises: [
      "An all-powerful evil demon could, in principle, create a complete illusion of reality",
      "If such a demon existed, all my sensory experiences could be false",
      "I have no way to definitively prove that such a demon does not exist",
      "Knowledge requires certainty that cannot be undermined by possible deception"
    ],
    conclusion: "I cannot have certain knowledge about the external world based on sensory experience alone"
  },
  {
    id: 'categorical',
    name: "Kant's Categorical Imperative",
    author: 'Immanuel Kant (1785)',
    text: "Act only according to that maxim by which you can at the same time will that it should become a universal law. If you cannot universalize your action without contradiction, it is morally wrong. Lying, for example, cannot be universalized because if everyone lied, the concept of truth would collapse.",
    premises: [
      "A moral action must be one whose underlying principle (maxim) could be willed as a universal law",
      "If universalizing a maxim leads to a logical contradiction, the action is morally impermissible",
      "Lying cannot be universalized: if everyone lied, trust and communication would collapse",
      "Moral duty is derived from rational consistency, not from consequences"
    ],
    conclusion: "Actions are moral only if their maxims can be consistently universalized without contradiction"
  },
  {
    id: 'chinese-room',
    name: "Searle's Chinese Room",
    author: 'John Searle (1980)',
    text: "Imagine a person in a room who follows English instructions to manipulate Chinese symbols. To outside observers, the room appears to understand Chinese. But the person inside understands nothing — they are merely following syntactic rules. Similarly, a computer running a program does not understand; it merely manipulates symbols. Therefore, strong AI (machines that truly understand) is impossible through computation alone.",
    premises: [
      "A person following symbol manipulation rules can produce correct Chinese responses without understanding Chinese",
      "The person in the room has syntax (rules for symbol manipulation) but no semantics (understanding of meaning)",
      "A computer program operates the same way: it manipulates symbols according to rules",
      "Understanding requires more than syntactic manipulation — it requires semantic content"
    ],
    conclusion: "Running a program cannot, by itself, produce genuine understanding or consciousness (strong AI is impossible through computation alone)"
  },
  {
    id: 'veil',
    name: "Rawls' Veil of Ignorance",
    author: 'John Rawls (1971)',
    text: "To determine fair principles of justice, imagine you are behind a 'veil of ignorance' — you do not know your position in society, your talents, or your conception of the good. Rational people behind this veil would choose principles that protect the least advantaged, because they might end up being the least advantaged themselves.",
    premises: [
      "Fair principles of justice should be chosen from a position of impartiality",
      "The veil of ignorance removes knowledge of one's position, talents, and values",
      "Rational agents behind the veil would minimize their worst-case outcome (maximin strategy)",
      "The worst-case outcome is being the least advantaged member of society"
    ],
    conclusion: "Just principles are those that maximize the position of the least advantaged members of society"
  },
  {
    id: 'ship-theseus',
    name: "The Ship of Theseus",
    author: 'Plutarch (c. 75 CE)',
    text: "If every plank of a ship is gradually replaced over time, is it still the same ship? If the old planks are reassembled into a ship, which is the 'real' Ship of Theseus? This suggests that identity cannot be grounded in material composition alone.",
    premises: [
      "The Ship of Theseus has all its planks replaced one by one over time",
      "At each step of replacement, common sense says it is still the same ship",
      "But if the old planks are reassembled into a complete ship, two ships now claim the identity",
      "Both ships have equal claim: one by continuity of form, the other by continuity of matter"
    ],
    conclusion: "Material composition alone cannot determine identity — identity is a more complex philosophical problem than physical persistence"
  },
  {
    id: 'social-contract',
    name: "Hobbes' Social Contract",
    author: 'Thomas Hobbes (1651)',
    text: "In the state of nature, without government, life would be 'solitary, poor, nasty, brutish, and short.' Rational individuals would agree to surrender some freedoms to a sovereign authority in exchange for security and social order. This agreement is the social contract.",
    premises: [
      "In the state of nature, there is no authority to enforce rules or protect rights",
      "Without authority, every person is in competition with every other person (war of all against all)",
      "Rational self-interest motivates individuals to seek peace and security",
      "Peace and security can only be achieved by surrendering certain freedoms to a sovereign authority"
    ],
    conclusion: "Legitimate political authority arises from a social contract in which individuals trade some freedom for collective security"
  }
]

export const FALLACIES = [
  { id: 'ad-hominem', name: 'Ad Hominem', description: 'Attacking the person making the argument rather than the argument itself' },
  { id: 'straw-man', name: 'Straw Man', description: 'Misrepresenting someone\'s argument to make it easier to attack' },
  { id: 'begging-question', name: 'Begging the Question', description: 'Assuming the conclusion within the premises (circular reasoning)' },
  { id: 'false-dichotomy', name: 'False Dichotomy', description: 'Presenting only two options when more exist' },
  { id: 'slippery-slope', name: 'Slippery Slope', description: 'Claiming one event will inevitably lead to extreme consequences without justification' },
  { id: 'appeal-authority', name: 'Appeal to Authority', description: 'Using an authority figure\'s opinion as evidence when their expertise is irrelevant' },
  { id: 'red-herring', name: 'Red Herring', description: 'Introducing an irrelevant topic to divert attention from the original issue' },
  { id: 'tu-quoque', name: 'Tu Quoque', description: 'Deflecting criticism by pointing to the accuser\'s similar behavior' },
  { id: 'appeal-emotion', name: 'Appeal to Emotion', description: 'Using emotional manipulation rather than logical reasoning' },
  { id: 'hasty-generalization', name: 'Hasty Generalization', description: 'Drawing a broad conclusion from insufficient evidence' },
  { id: 'equivocation', name: 'Equivocation', description: 'Using a word with multiple meanings in different parts of the argument' },
  { id: 'composition', name: 'Fallacy of Composition', description: 'Assuming what is true of parts must be true of the whole' },
]
