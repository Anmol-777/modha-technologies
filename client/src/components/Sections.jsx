import { useRef, useState, useEffect } from 'react'
import { useTranslation, Trans } from 'react-i18next'
import EditableText from './EditableText'
import EditableImage from './EditableImage'
import { getContent } from '../api'

function useContent(section) {
  const [data, setData] = useState({})
  useEffect(() => {
    getContent(section)
      .then(setData)
      .catch(() => {})
  }, [section])
  return data
}

export function HeroSection() {
  const { t } = useTranslation()
  const content = useContent('home')

  const heading = content['hero-heading'];
  const tagline = content['hero-tagline'];
  const cta = content['hero-cta'];
  const badge = content['hero-badge'];
  const heroImage = content['hero-image'];

  return (
    <section style={{
      position: 'relative',
      width: '100%',
      height: 450,
      marginTop: 64,
      overflow: 'hidden',
    }}>
      <EditableImage
        contentId={heroImage?.id}
        section="home"
        contentKey="hero-image"
        src={heroImage?.value || "/images/image12.jpg"}
        alt={t('home.heroAlt')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
        wrapperStyle={{ position: 'absolute', inset: 0 }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to right, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.25) 50%, transparent 100%)',
      }} />

      <div style={{
        position: 'relative',
        height: '100%',
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div style={{ maxWidth: 280 }}>
          <h1 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 34,
            fontWeight: 400,
            lineHeight: 1.1,
            color: '#2E2E2E',
          }}>
            <EditableText
              contentId={heading?.id}
              section="home"
              contentKey="hero-heading"
              value={heading?.value || t('home.heroHeading')}
              tag="span"
            >
              {heading?.value || t('home.heroHeading')}
            </EditableText>
          </h1>
          <p style={{
            marginTop: 16,
            fontSize: 16,
            lineHeight: 1.5,
            color: '#2E2E2E',
          }}>
            {tagline ? (
              <EditableText contentId={tagline.id} value={tagline.value}>
                {tagline.value}
              </EditableText>
            ) : (
              <EditableText
                section="home"
                contentKey="hero-tagline"
                value={t('home.heroText')}
              >
                <Trans i18nKey="home.heroText">
                  Empowering the <strong style={{ color: '#48663F' }}>hands</strong> that clothe the nation
                </Trans>
              </EditableText>
            )}
          </p>
          <a
            href="/products"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 24,
              padding: '14px 28px',
              background: '#496C42',
              color: '#fff',
              borderRadius: 999,
              fontFamily: "'Poppins', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.target.style.background = '#3a5a34'}
            onMouseLeave={e => e.target.style.background = '#496C42'}
          >
            {cta ? (
              <EditableText contentId={cta.id} value={cta.value}>
                {cta.value}
              </EditableText>
            ) : (
              <EditableText
                section="home"
                contentKey="hero-cta"
                value={t('home.exploreProduct')}
              >
                {t('home.exploreProduct')}
              </EditableText>
            )}
            <span style={{ fontSize: 18 }}>→</span>
          </a>
        </div>
      </div>

      <div style={{
        position: 'absolute',
        bottom: 16,
        left: 20,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        background: '#48663F',
        borderRadius: 8,
        padding: '6px 12px',
      }}>
        <div style={{ width: 16, height: 16, borderRadius: 4, background: '#3a5a34' }} />
        <span style={{ fontSize: 11, fontWeight: 600, color: '#fff' }}>
          {badge ? (
            <EditableText contentId={badge.id} value={badge.value}>
              {badge.value}
            </EditableText>
          ) : (
            <EditableText
              section="home"
              contentKey="hero-badge"
              value={t('home.badge')}
            >
              {t('home.badge')}
            </EditableText>
          )}
        </span>
      </div>
    </section>
  )
}

export function FeaturesSection() {
  const { t } = useTranslation()
  const content = useContent('home')

  const heading = content['features-heading'];
  const image = content['features-image'];

  return (
    <section style={{
      width: '100%',
      background: '#DDE8D3',
      padding: '32px 20px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 24,
          fontWeight: 400,
          color: '#48663F',
          textAlign: 'center',
        }}>
          {heading ? (
            <EditableText contentId={heading.id} value={heading.value}>
              {heading.value}
            </EditableText>
          ) : (
            <EditableText
              section="home"
              contentKey="features-heading"
              value={t('home.keyFeatures')}
            >
              {t('home.keyFeatures')}
            </EditableText>
          )}
        </h2>
        <div style={{
          marginTop: 20,
          width: '100%',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}>
          <EditableImage
            contentId={image?.id}
            section="home"
            contentKey="features-image"
            src={image?.value || "/images/key.jpg"}
            alt={t('home.keyFeaturesAlt')}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
      </div>
    </section>
  )
}

export function VideoSection() {
  const { t } = useTranslation()
  const content = useContent('home')

  const heading = content['video-heading'];

  return (
    <section style={{
      width: '100%',
      background: '#DDE8D3',
      padding: '32px 20px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 22,
          color: '#48663F',
          textAlign: 'center',
          marginBottom: 20,
        }}>
          {heading ? (
            <EditableText contentId={heading.id} value={heading.value}>
              {heading.value}
            </EditableText>
          ) : (
            <EditableText
              section="home"
              contentKey="video-heading"
              value="Watch The Impact"
            >
              Watch The Impact
            </EditableText>
          )}
        </h2>
        <div style={{
          width: '100%',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          maxWidth: 800,
          margin: '0 auto',
        }}>
          <video
            src="/videos/video.mp4"
            controls
            muted
            autoPlay
            loop
            playsInline
            style={{
              width: '100%',
              display: 'block',
              aspectRatio: '16/9',
              objectFit: 'cover',
            }}
          />
        </div>
      </div>
    </section>
  )
}

export function TestimonialsSection() {
  const { t } = useTranslation()
  const scrollRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [expanded, setExpanded] = useState({})
  const content = useContent('home')

  const heading = content['testimonials-heading'];

  const testimonials = [
    {
      quoteKey: 'testimonial-1-quote',
      authorKey: 'testimonial-1-author',
      imageKey: 'testimonial-1-image',
      quote: "It is really good. After I became disabled, Sivakumar Modha personally helped me by making a machine for me. It's been 3 years with no repairs, and it has given me a way to live independently again.",
      author: t('home.testimonial1Author'),
      image: "/images/woman.jpg",
    },
    {
      quoteKey: 'testimonial-2-quote',
      authorKey: 'testimonial-2-author',
      imageKey: 'testimonial-2-image',
      quote: "It has been really good. I've been using it for 6 months, and it was easy to set up without any tutorial. It fits well into my workflow and has made the process simpler and more comfortable.",
      author: t('home.testimonial2Author'),
      image: "/images/man1.jpg",
    },
  ]

  const handleScroll = () => {
    if (!scrollRef.current) return
    const idx = Math.round(scrollRef.current.scrollLeft / scrollRef.current.offsetWidth)
    setActiveIndex(idx)
  }

  function toggleExpand(i) {
    setExpanded(prev => ({ ...prev, [i]: !prev[i] }))
  }

  function truncateText(text, lines) {
    const words = text.split(' ')
    const wordsPerLine = 10
    const maxWords = wordsPerLine * lines
    return words.length > maxWords ? words.slice(0, maxWords).join(' ') + '...' : text
  }

  return (
    <section style={{ width: '100%', background: '#fff', padding: '36px 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 22,
          color: '#48663F',
          textAlign: 'center',
          marginBottom: 24,
        }}>
          {heading ? (
            <EditableText contentId={heading.id} value={heading.value}>
              {heading.value}
            </EditableText>
          ) : (
            <EditableText
              section="home"
              contentKey="testimonials-heading"
              value={t('home.voicesFromTheLoom')}
            >
              {t('home.voicesFromTheLoom')}
            </EditableText>
          )}
        </h2>
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          style={{
            display: 'flex',
            gap: 16,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            margin: '0 -20px',
            padding: '0 20px',
          }}
          className="scrollbar-hide"
        >
          {testimonials.map((tItem, i) => {
            const isExpanded = expanded[i] || false
            return (
              <div key={i} style={{
                flex: '0 0 300px',
                scrollSnapAlign: 'start',
                borderRadius: 20,
                background: '#fff',
                border: '1px solid #f0f0f0',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}>
                <div style={{ width: '100%', height: 220, background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px 20px 0 0' }}>
                  <EditableImage
                    section="home"
                    contentKey={tItem.imageKey}
                    src={tItem.image}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#ffffff', display: 'block' }}
                    wrapperStyle={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  />
                </div>
                <div style={{
                  padding: 16,
                  transition: 'height 200ms ease',
                }}>
                  <p style={{ fontSize: 14, color: '#2E2E2E', lineHeight: 1.6, marginBottom: 12 }}>
                    &ldquo;{isExpanded ? tItem.quote : truncateText(tItem.quote, 2)}&rdquo;
                  </p>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#48663F', marginBottom: 8 }}>
                    {tItem.author}
                  </p>
                  <button
                    onClick={() => toggleExpand(i)}
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      color: '#48663F',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    {isExpanded ? 'Read less \u2190' : 'Read more \u2192'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 16 }}>
          {testimonials.map((_, i) => (
            <button key={i} style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: i === activeIndex ? '#48663F' : '#d1d5db',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
            }} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function AwardsSection() {
  const { t } = useTranslation()
  const content = useContent('home')

  const heading = content['awards-heading'];

  return (
    <section id="awards" style={{ width: '100%', background: '#fff', padding: '36px 20px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 22,
          color: '#48663F',
          textAlign: 'center',
          marginBottom: 24,
        }}>
          {heading ? (
            <EditableText contentId={heading.id} value={heading.value}>
              {heading.value}
            </EditableText>
          ) : (
            <EditableText
              section="home"
              contentKey="awards-heading"
              value={t('home.awardsAndRecognition')}
            >
              {t('home.awardsAndRecognition')}
            </EditableText>
          )}
        </h2>
        <div style={{
          width: '100%',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          maxWidth: 800,
          margin: '0 auto',
        }}>
          <EditableImage
            section="home"
            contentKey="awards-image-1"
            src="/images/awards.jpg"
            alt={t('home.awardsAndRecognition')}
            style={{ width: '100%', height: 'auto', objectFit: 'contain', display: 'block', borderRadius: 20 }}
          />
        </div>
      </div>
    </section>
  )
}
