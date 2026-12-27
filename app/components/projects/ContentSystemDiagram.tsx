export default function ContentSystemDiagram() {
  const blocks = [
    {
      number: "01",
      name: "Paragraph",
      description: "Texte et contenu éditorial",
    },
    {
      number: "02",
      name: "Highlight",
      description: "Contenu mis en évidence",
    },
    {
      number: "03",
      name: "Image",
      description: "Photographies et visuels",
    },
    {
      number: "04",
      name: "Embed",
      description: "YouTube et SoundCloud",
    },
    {
      number: "05",
      name: "Bandcamp",
      description: "Lecteurs et contenus musicaux",
    },
  ];

  return (
    <section className="content-system">
      <div className="content-system-heading">
        <span className="project-eyebrow">
          Content architecture
        </span>

        <h2>
          La liberté dans le contenu.
          <br />
          {`La cohérence dans l'expérience.`}
        </h2>

        <p>
          Des blocs indépendants, assemblés dans un fichier JSON
          pour composer des pages qui évoluent librement.
        </p>
      </div>

      <div className="content-system-flow">
        <div className="content-system-step">
          <span className="content-system-number">01 / INPUT</span>
          <h3>Le contenu</h3>

          <div className="content-system-json">
            <span className="json-muted">{"{"}</span>
            <span>
              {`"type":`} <strong>{`"paragraph"`}</strong>,
            </span>
            <span>
              {`"content":`} <strong>{`"Un projet..."`}</strong>
            </span>
            <span className="json-muted">{"}"}</span>
          </div>

          <p>{`Un fichier JSON définit le contenu et l'ordre des blocs.`}</p>
        </div>

        <div className="content-system-connector">
          <span>↓</span>
        </div>

        <div className="content-system-step">
          <span className="content-system-number">02 / MODULES</span>
          <h3>Les blocs</h3>

          <div className="content-system-blocks">
            {blocks.map((block) => (
              <div className="content-system-block" key={block.number}>
                <span>{block.number}</span>

                <div>
                  <strong>{block.name}</strong>
                  <small>{block.description}</small>
                </div>

                <span className="content-system-plus">+</span>
              </div>
            ))}
          </div>

          <p>
            Chaque type de bloc possède sa propre structure
            et sa propre présentation.
          </p>
        </div>

        <div className="content-system-connector">
          <span>↓</span>
        </div>

        <div className="content-system-output">
          <span className="content-system-number">03 / OUTPUT</span>
          <h3>Une page sur mesure.</h3>

          <div className="content-system-preview">
            <div className="preview-line preview-line-short" />
            <div className="preview-line" />
            <div className="preview-image" />
            <div className="preview-line preview-line-short" />
            <div className="preview-highlight" />
            <div className="preview-line" />
          </div>

          <p>
            Le site interprète les données et génère
            automatiquement la page.
          </p>
        </div>
      </div>
    </section>
  );
}
