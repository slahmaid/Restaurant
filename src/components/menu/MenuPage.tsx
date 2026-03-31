import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import '../home/home.css'
import { SiteHeader } from '../layout/SiteHeader'
import {
  MENU_PDF_URL,
  MENU_TABS,
  MENUS,
  type DietaryTag,
  type MenuTabId,
} from './menuData'
import './menu.css'

const TAB_IDS = MENU_TABS.map((t) => t.id) as MenuTabId[]

const DIETARY_LABELS: Record<DietaryTag, string> = {
  V: 'Vegetarian',
  GF: 'Gluten-free as described',
  DF: 'Dairy-free—ask server',
}

function parseTab(raw: string | null): MenuTabId {
  if (raw && TAB_IDS.includes(raw as MenuTabId)) return raw as MenuTabId
  return 'dinner'
}

export function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const fromUrl = parseTab(searchParams.get('tab'))
  const [tab, setTab] = useState<MenuTabId>(fromUrl)

  useEffect(() => {
    setTab(parseTab(searchParams.get('tab')))
  }, [searchParams])

  const activeMeta = useMemo(
    () => MENU_TABS.find((t) => t.id === tab)!,
    [tab],
  )

  const sections = MENUS[tab]

  function selectTab(next: MenuTabId) {
    setTab(next)
    setSearchParams({ tab: next }, { replace: true })
  }

  return (
    <div className="menu-page">
      <a className="menu-page__skip" href="#menu-panels">
        Skip to menu
      </a>
      <SiteHeader variant="solid" />
      <main className="menu-main">
        <header className="menu-hero">
          <p className="menu-hero__eyebrow">Mercato</p>
          <h1 className="menu-hero__title">Menus</h1>
          <p className="menu-hero__lead">
            Lunch, dinner, bar, and a rotating seasonal sheet—updated often;
            last printed {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}.
          </p>
          <p className="menu-hero__legend">
            New here? Most first-time guests start with the dinner menu and ask for a wine pairing.
          </p>
          <p className="menu-hero__legend">
            <abbr title="Vegetarian">V</abbr>, <abbr title="Gluten-free">GF</abbr>,{' '}
            <abbr title="Dairy-free option">DF</abbr> — shown when applicable; ask your server to
            confirm.
          </p>
        </header>

        <div className="menu-tabs-wrap">
          <div
            role="tablist"
            aria-label="Menu type"
            aria-describedby="menu-tab-desc"
            className="menu-tabs"
          >
            {MENU_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                tabIndex={tab === t.id ? 0 : -1}
                className={`menu-tab${tab === t.id ? ' menu-tab--active' : ''}`}
                onClick={() => selectTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="menu-tabs__blurb" id="menu-tab-desc">
            {activeMeta.blurb}
          </p>
        </div>

        <div
          id="menu-panels"
          className="menu-panels"
          aria-live="polite"
        >
          {MENU_TABS.map((t) => (
            <section
              key={t.id}
              role="tabpanel"
              id={`panel-${t.id}`}
              aria-labelledby={`tab-${t.id}`}
              hidden={tab !== t.id}
              className="menu-panel"
            >
              {tab === t.id &&
                sections.map((section) => (
                  <section
                    key={section.title}
                    className="menu-section"
                    aria-label={section.title}
                  >
                    <div className="menu-section__head">
                      <h2 className="menu-section__title">{section.title}</h2>
                      {section.note ? (
                        <p className="menu-section__note">{section.note}</p>
                      ) : null}
                    </div>
                    <ul className="menu-items">
                      {section.items.map((item) => (
                        <li key={item.name} className="menu-item">
                          <div className="menu-item__row">
                            <span className="menu-item__name">
                              {item.name}
                              {item.dietary?.length ? (
                                <span className="menu-item__dietary">
                                  {item.dietary.map((tag) => (
                                    <abbr
                                      key={tag}
                                      className="menu-dietary"
                                      title={DIETARY_LABELS[tag]}
                                    >
                                      {tag}
                                    </abbr>
                                  ))}
                                </span>
                              ) : null}
                            </span>
                            <span
                              className="menu-item__dots"
                              aria-hidden="true"
                            />
                            <span className="menu-item__price">
                              {item.price === '—' || item.price === 'MP'
                                ? item.price
                                : `$${item.price}`}
                            </span>
                          </div>
                          {item.description ? (
                            <p className="menu-item__desc">{item.description}</p>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
            </section>
          ))}
        </div>

        <footer className="menu-footer">
          <p className="menu-footer__note">
            <abbr title="Vegetarian">V</abbr> vegetarian ·{' '}
            <abbr title="Gluten-free available">GF</abbr> available on request.
            Consuming raw or undercooked meats, seafood, or eggs may increase
            risk of foodborne illness.
            <br />
            Our kitchen uses shared equipment. Dietary cues are kitchen
            guidance, not a guarantee—please ask your server to confirm
            allergens and ingredients.
          </p>
          <div className="menu-footer__actions">
            {MENU_PDF_URL ? (
              <a
                className="menu-footer__pdf"
                href={MENU_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download PDF menu
              </a>
            ) : null}
            <Link className="menu-footer__link" to="/reserve">
              Reserve now → usually under 2 minutes
            </Link>
          </div>
        </footer>
      </main>
    </div>
  )
}
