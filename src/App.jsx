import StaggeredMenu from './components/StaggeredMenu';
import AsciiRipple from './components/AsciiRipple';
import { profile, menuItems, socials, projects, experience, volunteering, awards, contact } from './data';


const PAGE = '#10221b';
const BONE = '#efe9da';
const MINT = '#b5d3a8'; 
const MOSS = '#4f6b45';

const year = new Date().getFullYear();

const menuSocials = contact.email
  ? [...socials, { label: 'Email', link: `mailto:${contact.email}` }]
  : socials;

function RoleRows({ items }) {
  return (
    <ul className="rows">
      {items.map(item => (
        <li className="row" key={item.role + item.org}>
          <div className="row-head">
            <h3>{item.role}</h3>
            <span className="org">{item.org}</span>
            <span className="meta">{item.period}</span>
          </div>
          <div className="row-detail">
            <p>{item.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Section({ id, label, className = '', children }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-label`}>
      <div className="wrap section-grid">
        <h2 className="section-label" id={`${id}-label`}>
          {label}
        </h2>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <StaggeredMenu
        isFixed
        position="right"
        items={menuItems}
        socialItems={menuSocials}
        displaySocials
        displayItemNumbering
        logo={profile.logo}
        colors={[MOSS, MINT]}
        accentColor={BONE}
        menuButtonColor={BONE}
        openMenuButtonColor={BONE}
        changeMenuColorOnOpen={false}
      />
      <div className="header-bar" aria-hidden="true" />

      <main>
        <section id="home" className="hero">
          <AsciiRipple
            text={profile.rippleText}
            binary
            textColor={MINT}
            crestColor={MINT}
            troughColor={MOSS}
            backgroundColor={PAGE}
          />
          <div className="wrap hero-content">
            <p className="eyebrow">{profile.eyebrow}</p>
            <h1 className="hero-name">
              <span>{profile.firstName}</span> <span>{profile.lastName}</span>
            </h1>
            <div className="hero-foot">
              <p className="lead">{profile.lead}</p>
              <div className="hero-side">
                <div className="hero-actions">
                  <a className="button button-solid" href="#projects">
                    See projects
                  </a>
                  <a className="button" href={socials[0].link} target="_blank" rel="noopener noreferrer">
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Section id="about" label="About">
          <div className="about">
            <div className="prose">
              {profile.about.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="facts">
              {profile.facts.map(fact => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="chips" aria-label="Tools I use">
            {profile.toolbox.map(tool => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </Section>

        <Section id="projects" label="Projects">
          <ul className="rows">
            {projects.map(project => (
              <li className="row project" key={project.title}>
                <div className="row-head">
                  <h3>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        {project.title} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <span className="org">{project.kind}</span>
                  <span className="meta">
                    {project.period}
                    {project.status && <span className="status">{project.status}</span>}
                  </span>
                </div>
                <div className="row-detail">
                  <p>{project.description}</p>
                  <ul className="tags" aria-label="Built with">
                    {project.tags.map(tag => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" label="Experience">
          <RoleRows items={experience} />

          <h3 className="sub-label">Volunteering</h3>
          <RoleRows items={volunteering} />

          <h3 className="sub-label">Awards and scholarships</h3>
          <ul className="awards">
            {awards.map(award => (
              <li key={award.name}>
                <span>{award.name}</span>
                <span className="year">{award.year}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" label="Contact" className="contact">
          <p className="contact-heading">{contact.heading}</p>
          <p className="contact-text">{contact.text}</p>
          <ul className="contact-links">
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            )}
            {socials.map(social => (
              <li key={social.label}>
                <a href={social.link} target="_blank" rel="noopener noreferrer">
                  {social.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>
            © {year} {profile.name}
          </span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </>
  );
}