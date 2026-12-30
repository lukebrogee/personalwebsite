import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';

function ProjectBanner({ project }) {
  const { logo, background, position = 'right center' } = project.banner ?? {};
  return (
    <header className={`project-banner${background ? ' has-image' : ''}`}>
      {/* Image stays pinned in place while the page scrolls up over it */}
      {background && (
        <div
          className="project-banner-photo"
          style={{ backgroundImage: `url(${background})`, backgroundPosition: position }}
          aria-hidden="true"
        />
      )}
      <div className="project-banner-inner">
        <Link to="/#projects" className="project-back-link">&larr; Back to home</Link>
        <div className="project-banner-brand">
          {logo && <img src={logo} alt={`${project.title} logo`} className="project-banner-logo" />}
          <div>
            {(project.category || project.year) && (
              <p className="project-banner-category">
                {[project.category, project.year].filter(Boolean).join(' \u00b7 ')}
              </p>
            )}
            <h1 className="project-banner-title">{project.title}</h1>
          </div>
        </div>
      </div>
    </header>
  );
}

function ProjectOverview({ paragraphs }) {
  return (
    <section className="project-section">
      <h2 className="project-section-heading">Overview</h2>
      <div className="project-overview">
        {paragraphs.filter((block) => block?.length).map((block, index) =>
          Array.isArray(block) ? (
            <ul key={index} className="project-overview-list">
              {block.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p key={index}>{block}</p>
          ),
        )}
      </div>
    </section>
  );
}

function StackNode({ node, variant, nodeRef }) {
  return (
    <div ref={nodeRef} className={`stack-node is-${variant}`}>
      {node.logo && <img src={node.logo} alt="" className="stack-box-logo" />}
      <span className="stack-box-name">{node.name}</span>
      {node.detail && <span className="stack-box-detail">{node.detail}</span>}
    </div>
  );
}

function StackDiagram({ stack }) {
  const containerRef = useRef(null);
  const nodeRefs = useRef(new Map());
  const [lines, setLines] = useState([]);

  const setNodeRef = (key) => (element) => {
    if (element) nodeRefs.current.set(key, element);
    else nodeRefs.current.delete(key);
  };

  // Measure where each square landed and draw the connecting lines between them.
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const measure = () => {
      const origin = container.getBoundingClientRect();
      const box = (key) => {
        const element = nodeRefs.current.get(key);
        if (!element) return null;
        const rect = element.getBoundingClientRect();
        return {
          left: rect.left - origin.left,
          right: rect.right - origin.left,
          top: rect.top - origin.top,
          bottom: rect.bottom - origin.top,
          centerX: rect.left - origin.left + rect.width / 2,
          centerY: rect.top - origin.top + rect.height / 2,
        };
      };

      // Phones lay the diagram out top to bottom (see the CSS), so the lines turn too.
      const vertical = getComputedStyle(container).flexDirection === 'column';

      const next = [];
      stack.forEach((layer, index) => {
        const main = box(`main-${index}`);
        if (!main) return;

        // Main path: straight line to the next layer
        const following = box(`main-${index + 1}`);
        const followingGroup = box(`group-${index + 1}`);
        if (following && vertical) {
          // Down to the top of the next layer's label, so the line doesn't cross it
          next.push({ x1: main.centerX, y1: main.bottom, x2: following.centerX, y2: followingGroup.top - 6 });
        } else if (following) {
          next.push({ x1: main.right, y1: main.centerY, x2: following.left, y2: following.centerY });
        }

        // Branches: angled lines from the main square to each branch
        (layer.branches ?? []).forEach((_, branchIndex) => {
          const branch = box(`branch-${index}-${branchIndex}`);
          if (branch && vertical) {
            next.push({ x1: main.right, y1: main.centerY, x2: branch.left, y2: branch.centerY });
          } else if (branch) {
            next.push({ x1: main.centerX, y1: main.bottom, x2: branch.centerX, y2: branch.top });
          }
        });
      });
      setLines(next);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [stack]);

  return (
    <section className="project-section">
      <h2 className="project-section-heading">Full Stack</h2>
      <div className="stack-scroll">
        <div ref={containerRef} className="stack-tree">
          <svg className="stack-lines" aria-hidden="true">
            {lines.map((line) => (
              <line key={`${line.x1}-${line.y1}-${line.x2}-${line.y2}`} {...line} />
            ))}
          </svg>
          {stack.map((layer, index) => (
            <div key={`${layer.layer}-${layer.name}`} className="stack-column">
              <div ref={setNodeRef(`group-${index}`)} className="stack-main">
                <span className="stack-layer">{layer.layer}</span>
                <StackNode node={layer} variant="main" nodeRef={setNodeRef(`main-${index}`)} />
              </div>
              {layer.branches?.length > 0 && (
                <div className="stack-branches">
                  {layer.branches.map((branch, branchIndex) => (
                    <StackNode
                      key={`${branch.name}-${branch.detail ?? ''}`}
                      node={branch}
                      variant="branch"
                      nodeRef={setNodeRef(`branch-${index}-${branchIndex}`)}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Photos side by side at one shared height, uncropped: each photo's width is
// proportional to its shape, measured once it loads.
// A video that plays like a moving photo: always muted, looping, with no controls,
// so it can't be paused or unmuted.
function AmbientVideo({ item, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    // React doesn't reliably set the muted attribute, and browsers only autoplay muted video
    video.muted = true;
    const resume = () => {
      video.play().catch(() => {});
    };
    resume();
    // Some browsers pause background video to save power; start it again
    video.addEventListener('pause', resume);
    return () => video.removeEventListener('pause', resume);
  }, []);

  return (
    <video
      ref={ref}
      src={item.src}
      poster={item.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      aria-label={item.alt}
      className="feature-media is-ambient"
      style={{ ...(item.aspectRatio ? { aspectRatio: item.aspectRatio } : {}), ...style }}
      onContextMenu={(event) => event.preventDefault()}
    />
  );
}

function MediaRow({ media, title }) {
  const [ratios, setRatios] = useState({});

  return (
    <div className="feature-media-row">
      {media.map((item) => (
        <img
          key={item.src}
          src={item.src}
          alt={item.alt ?? title}
          loading="lazy"
          className="feature-media is-uncropped"
          style={{ flex: `${ratios[item.src] ?? 1} 1 0` }}
          onLoad={(event) => {
            const { naturalWidth, naturalHeight } = event.currentTarget;
            setRatios((current) => ({ ...current, [item.src]: naturalWidth / naturalHeight }));
          }}
        />
      ))}
    </div>
  );
}

function FeatureMedia({ media, title, layout }) {
  if (!media.length) {
    return <div className="feature-media-placeholder">Image or video coming soon</div>;
  }

  if (layout === 'row' && media.every((item) => item.type !== 'video')) {
    return <MediaRow media={media} title={title} />;
  }

  if (layout === 'row' && media.every((item) => item.type === 'video' && item.ambient)) {
    return (
      <div className="feature-media-row">
        {media.map((item) => (
          <AmbientVideo key={item.src} item={item} style={{ flex: '1 1 0', minWidth: 0 }} />
        ))}
      </div>
    );
  }

  if (layout === 'grid' && media.every((item) => item.type !== 'video')) {
    return (
      <div className="feature-media-grid">
        {media.map((item) => (
          <img key={item.src} src={item.src} alt={item.alt ?? title} loading="lazy" className="feature-media" />
        ))}
      </div>
    );
  }

  return (
    <div className="feature-media-list">
      {media.map((item) =>
        item.type === 'video' && item.ambient ? (
          <AmbientVideo key={item.src} item={item} />
        ) : item.type === 'video' ? (
          <video
            key={item.src}
            // #t=0.1 makes mobile Safari show the first frame instead of a black box
            src={item.poster ? item.src : `${item.src}#t=0.1`}
            poster={item.poster}
            controls
            playsInline
            preload="metadata"
            className="feature-media"
            // Reserve the video's frame before it loads, so the layout doesn't jump
            style={item.aspectRatio ? { aspectRatio: item.aspectRatio, height: 'min(600px, 80vh)' } : undefined}
          />
        ) : (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt ?? title}
            loading="lazy"
            className={`feature-media${item.uncropped ? ' is-uncropped' : ''}`}
          />
        ),
      )}
    </div>
  );
}

// A description is one string, or a list like the overview: strings become
// paragraphs and a nested list becomes bullet points.
function FeatureDescription({ description }) {
  if (!Array.isArray(description)) {
    return <p className="feature-description">{description}</p>;
  }

  return (
    <div className="feature-description">
      {description.map((block, index) =>
        Array.isArray(block) ? (
          <ul key={index} className="feature-description-list">
            {block.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p key={index}>{block}</p>
        ),
      )}
    </div>
  );
}

// One tile per logo; `logo` is a single { src, alt } or a list of them.
function FeatureLogos({ logo, small }) {
  return (
    <div className={`feature-logos${small ? ' is-small' : ''}`}>
      {[logo].flat().map((item) => (
        <div key={item.src} className="feature-logo">
          <img src={item.src} alt={item.alt} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

function KeyFeatures({ features, heading = 'Key Features' }) {
  return (
    <section className="project-section">
      <h2 className="project-section-heading">{heading}</h2>
      <div className="feature-list">
        {features.map((feature, index) => (
          <article key={feature.title} className={`feature-row${index % 2 === 1 ? ' is-reversed' : ''}${feature.media || feature.logo ? '' : ' is-text-only'}`}>
            {feature.media ? (
              <FeatureMedia media={feature.media} title={feature.title} layout={feature.mediaLayout} />
            ) : (
              feature.logo && <FeatureLogos logo={feature.logo} />
            )}
            <div className="feature-text">
              {/* With media already in the other column, the logo sits small above the title */}
              {feature.media && feature.logo && <FeatureLogos logo={feature.logo} small />}
              <h3 className="feature-title">{feature.title}</h3>
              <FeatureDescription description={feature.description} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Architecture({ diagram }) {
  return (
    <section className="project-section">
      <h2 className="project-section-heading">Architecture</h2>
      {/* The labels are small on narrow screens, so the diagram opens full size */}
      <a href={diagram.src} target="_blank" rel="noreferrer">
        <img src={diagram.src} alt={diagram.alt} className="project-architecture" />
      </a>
      {diagram.note && <p className="project-architecture-note">{diagram.note}</p>}
    </section>
  );
}

function LiveView({ live }) {
  // 'checking' | 'online' | 'offline'. An iframe can't report whether its page
  // loaded, so ping the address first: a no-cors fetch succeeds if anything answers.
  const [status, setStatus] = useState('checking');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus('checking');
    fetch(live.url, { mode: 'no-cors', cache: 'no-store' })
      .then(() => !cancelled && setStatus('online'))
      .catch(() => !cancelled && setStatus('offline'));
    return () => {
      cancelled = true;
    };
  }, [live.url, attempt]);

  return (
    <section className="project-section">
      <div className="live-view-header">
        <h2 className="project-section-heading">{live.title ?? 'Live View'}</h2>
        {status === 'online' && (
          <a className="live-view-open" href={live.url} target="_blank" rel="noreferrer">
            Open full screen ↗
          </a>
        )}
      </div>
      {(live.description || live.note) && (
        <div className="live-view-description">
          {live.description && <p>{live.description}</p>}
          {live.note && <p className="live-view-note">{live.note}</p>}
        </div>
      )}
      <div className="live-view-frame">
        {status === 'online' && (
          <iframe src={live.url} title={live.title ?? 'Live view'} loading="lazy" />
        )}
        {status !== 'online' && (
          <div className="live-view-offline">
            {status === 'checking' ? (
              <p>Connecting…</p>
            ) : (
              <>
                <p className="live-view-offline-title">The live view is offline right now.</p>
                <button type="button" className="live-view-retry" onClick={() => setAttempt((n) => n + 1)}>
                  Try again
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects[slug] ?? {
    title: 'Project',
    overview: ['Details for this project will be added here soon.'],
  };


  return (
    <>
      <ProjectBanner project={project} />
      <main className="project-page">
        {project.overview?.some((block) => block?.length) && <ProjectOverview paragraphs={project.overview} />}
        {project.architecture && <Architecture diagram={project.architecture} />}
        {project.website && (
          <div className="project-website">
            <a className="btn btn-primary" href={project.website} target="_blank" rel="noreferrer">
              Visit {new URL(project.website).hostname} ↗
            </a>
          </div>
        )}
        {project.liveView?.url && <LiveView live={project.liveView} />}
        {project.stack?.length > 0 && <StackDiagram stack={project.stack} />}
        {project.features?.length > 0 && <KeyFeatures features={project.features} heading={project.featuresHeading} />}
      </main>
    </>
  );
}
