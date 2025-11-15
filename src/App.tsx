import './App.css'

const interestTopics = [
  {
    id: 'people',
    title: 'People',
    description: 'Creators & local guides',
    icon: '👥',
    accent: 'linear-gradient(145deg, #ff9a9e, #fad0c4)',
  },
  {
    id: 'activities',
    title: 'Activities',
    description: 'Workshops & pop-ups',
    icon: '🎨',
    accent: 'linear-gradient(145deg, #a18cd1, #fbc2eb)',
  },
  {
    id: 'destinations',
    title: 'Destinations',
    description: 'Weekend escapes & day trips',
    icon: '🛤️',
    accent: 'linear-gradient(145deg, #f6d365, #fda085)',
  },
  {
    id: 'podcasts',
    title: 'Podcasts',
    description: 'Stories from the road',
    icon: '🎙️',
    accent: 'linear-gradient(145deg, #cfd9df, #e2ebf0)',
  },
  {
    id: 'stories',
    title: 'Stories',
    description: 'Fresh dispatches nightly',
    icon: '📰',
    accent: 'linear-gradient(145deg, #ffecd2, #fcb69f)',
  },
]

const suggestionCollections = [
  {
    id: 'locals',
    title: 'Neighborhood gems',
    summary: 'Keep up with the spots locals love most.',
    tags: ['Coffee walks', 'Hidden hikes', 'Street markets'],
  },
  {
    id: 'audio',
    title: 'Listen & go',
    summary: 'Podcasts that pair with long tram rides.',
    tags: ['City mixes', 'Micro docs'],
  },
]

function App() {
  return (
    <div className="app-shell">
      <div className="onboard-card">
        <div className="card-sheen" aria-hidden />
        <section className="hero">
          <p className="eyebrow">For you</p>
          <h1>What are you interested in?</h1>
          <p className="subtitle">
            Updates from interests you follow will appear here. Follow some things to get started.
          </p>
        </section>

        <section className="interest-list">
          {interestTopics.map((topic) => (
            <article key={topic.id} className="interest-item">
              <div className="interest-avatar" style={{ background: topic.accent }}>
                <span aria-hidden>{topic.icon}</span>
              </div>
              <div className="interest-copy">
                <p className="interest-title">{topic.title}</p>
                <p className="interest-description">{topic.description}</p>
              </div>
              <button type="button" className="pill-button">
                Follow
              </button>
            </article>
          ))}
        </section>

        <section className="suggestions">
          <header className="section-heading">
            <div>
              <p className="eyebrow">Suggested interest collections</p>
              <h2>Curated for your first week</h2>
            </div>
            <button type="button" className="link-button">
              See all
            </button>
          </header>

          <div className="suggestion-grid">
            {suggestionCollections.map((collection) => (
              <article key={collection.id} className="suggestion-card">
                <div className="suggestion-media">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="suggestion-copy">
                  <p className="suggestion-title">{collection.title}</p>
                  <p className="suggestion-summary">{collection.summary}</p>
                  <div className="suggestion-tags">
                    {collection.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="cta-row">
          <button type="button" className="pill-button secondary">
            Maybe later
          </button>
          <button type="button" className="pill-button primary">
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
