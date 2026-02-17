export function PainPoints() {
  const PAINS = [
    {
      emoji: '😤',
      quote: '"I spent 4 hours writing a proposal and lost the deal anyway because it looked generic."',
      source: 'r/freelance',
    },
    {
      emoji: '😩',
      quote: '"Writing proposals from scratch every time is exhausting. Half my week disappears into proposal writing."',
      source: 'G2 Review',
    },
    {
      emoji: '🤦',
      quote: '"My proposals look unprofessional compared to larger agencies. I\'m losing deals I should be winning."',
      source: 'r/smallbusiness',
    },
    {
      emoji: '💸',
      quote: '"By the time I finish a custom proposal, the client has already signed with someone who responded faster."',
      source: 'Agency Owner Forum',
    },
    {
      emoji: '😰',
      quote: '"I have no idea how to price my services, so I either undersell myself or scare clients away."',
      source: 'Hacker News',
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Sound Familiar?</h2>
          <p className="section-subtitle">
            Freelancers, agencies, and sales teams lose deals every day because of slow, generic proposals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PAINS.map((pain, i) => (
            <div key={i} className="card p-6">
              <div className="text-3xl mb-3">{pain.emoji}</div>
              <p className="text-gray-700 italic mb-3 leading-relaxed">{pain.quote}</p>
              <p className="text-sm text-gray-400">— {pain.source}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-6 py-4">
            <span className="text-2xl">✨</span>
            <p className="text-green-800 font-medium">
              ProposalAI solves all of this — generate a winning proposal in under 2 minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
