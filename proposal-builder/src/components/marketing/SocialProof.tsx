const TESTIMONIALS = [
  {
    name: 'Sarah K.',
    role: 'Freelance Developer',
    avatar: 'SK',
    rating: 5,
    text: 'I used to spend 3-4 hours on each proposal. With ProposalAI, I generate a professional proposal in 5 minutes and customize it. My win rate went from 20% to 45%.',
  },
  {
    name: 'Marcus T.',
    role: 'Digital Agency Owner',
    avatar: 'MT',
    rating: 5,
    text: 'We send 30+ proposals per month. ProposalAI saves us ~40 hours of work every month. The AI understands our pricing model and creates spot-on proposals every time.',
  },
  {
    name: 'Jennifer R.',
    role: 'Sales Consultant',
    avatar: 'JR',
    rating: 5,
    text: 'The email campaign feature is incredible. I generated an email sequence for a product launch and got 62% open rate on the first email. The AI-suggested subject lines are 🔥',
  },
];

const STATS = [
  { value: '2,400+', label: 'Proposals Created' },
  { value: '68%', label: 'Avg Win Rate Increase' },
  { value: '4.9/5', label: 'User Rating' },
  { value: '2 min', label: 'Avg Generation Time' },
];

export function SocialProof() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Trusted by Winning Teams</h2>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center card p-6">
              <p className="text-4xl font-bold text-blue-600 mb-1">{stat.value}</p>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card p-6">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
