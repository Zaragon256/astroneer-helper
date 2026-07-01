import { getPlanetIcon, getResourceIcon, getResourceImage } from '../data/resourceAssets'

export function InfoBlock({ block, onDragStart, onDropBefore, onRemove }) {
  return (
    <article
      className="info-block"
      data-tone={block.tone}
      draggable
      onDragStart={onDragStart}
      onDragOver={(event) => event.preventDefault()}
      onDrop={onDropBefore}
      style={{
        '--column-span': block.size.columns,
        '--row-span': block.size.rows,
      }}
    >
      <header>
        <div>
          <TagList tags={block.tag} />
          <h3>{block.title}</h3>
          <small>
            {block.size.columns} x {block.size.rows}
          </small>
        </div>
        <button type="button" aria-label={`Remove ${block.title}`} onClick={onRemove}>
          x
        </button>
      </header>

      {block.items && <ItemList items={block.items} />}
      {block.materialList && <MaterialList rows={block.materialList} />}
      {block.recipes && <KeyValueList className="recipe-list" entries={block.recipes} />}
      {block.planets && <KeyValueList className="planet-list" entries={block.planets} />}
      {block.powerRequirements && <PowerRequirementsTable rows={block.powerRequirements} />}
      {block.quest && <QuestDetails quest={block.quest} />}
      {block.notes && <NoteList notes={block.notes} />}
      {block.image && <img className="reference-image" src={block.image} alt={block.imageAlt || block.title} />}
    </article>
  )
}

function TagList({ tags }) {
  const normalizedTags = Array.isArray(tags) ? tags : [tags]

  return (
    <div className="tag-list">
      {normalizedTags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  )
}

function ItemList({ items }) {
  return (
    <ul className="resource-list">
      {items.map((item) => (
        <ResourceItem item={normalizeItem(item)} key={getItemKey(item)} />
      ))}
    </ul>
  )
}

function ResourceItem({ item }) {
  if (item.type === 'label') {
    return <li className="resource-item is-label">{item.text}</li>
  }

  if (item.type === 'recipe') {
    const inputs = item.inputs || [item.input]

    return (
      <li className="resource-item is-recipe" data-display={item.display}>
        <div className="recipe-inputs">
          {inputs.map((input) => (
            <ResourceMedia item={input} key={getItemKey(input)} />
          ))}
        </div>
        <span className="recipe-arrow">-&gt;</span>
        <ResourceMedia item={item.output} />
      </li>
    )
  }

  return (
    <li className="resource-item" data-display={item.display}>
      <ResourceMedia item={item} />
    </li>
  )
}

function ResourceMedia({ item }) {
  if (!item) return null

  const icon = item.icon ? getResourceIcon(item.icon) : undefined
  const image = item.image ? getResourceImage(item.image) : undefined

  return (
    <div className="resource-media" data-display={item.display}>
      <div className="resource-art">
        {icon && <img className="resource-icon" src={icon} alt="" />}
        {image && <img className="resource-image" src={image} alt="" />}
      </div>
      {item.text && <strong>{item.text}</strong>}
    </div>
  )
}

function normalizeItem(item) {
  if (typeof item === 'string') {
    return {
      type: 'label',
      text: item,
    }
  }

  return {
    type: 'simple',
    display: 'v',
    ...item,
  }
}

function getItemKey(item) {
  return typeof item === 'string' ? item : item.id || item.text || `${item.type}-${item.icon || item.image}`
}

function KeyValueList({ className, entries }) {
  return (
    <dl className={className}>
      {entries.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function MaterialList({ rows }) {
  return (
    <ul className="material-list">
      {rows.map((row) => {
        const icon = getResourceIcon(row.icon)

        return (
          <li key={row.name}>
            {icon && <img src={icon} alt="" />}
            <span>{row.amount}</span>
            <strong>{row.name}</strong>
          </li>
        )
      })}
    </ul>
  )
}

function PowerRequirementsTable({ rows }) {
  return (
    <div className="power-table" role="table" aria-label="Gateway Chamber power requirements">
      <div className="power-table-header" role="row">
        <span role="columnheader">Planet</span>
        <span role="columnheader">Chambers</span>
        <span role="columnheader">Power</span>
      </div>

      {rows.map((row) => {
        const icon = getPlanetIcon(row.icon)

        return (
          <div className="power-table-row" key={row.planet} role="row">
            <span className="planet-cell" role="cell">
              {icon && <img src={icon} alt="" />}
              {row.planet}
            </span>
            <span role="cell">{row.chambers}</span>
            <span role="cell">{row.power}</span>
          </div>
        )
      })}
    </div>
  )
}

function QuestDetails({ quest }) {
  return (
    <div className="quest-details">
      {quest.summary && <p className="quest-summary">{quest.summary}</p>}

      {quest.steps && (
        <ol className="quest-steps">
          {quest.steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </li>
          ))}
        </ol>
      )}

      {quest.resourceSections && (
        <div className="quest-sections">
          {quest.resourceSections.map((section) => (
            <section key={section.title}>
              <h4>{section.title}</h4>
              {section.description && <p>{section.description}</p>}
              <MaterialList rows={section.materials} />
            </section>
          ))}
        </div>
      )}

      {quest.rewards && (
        <section className="quest-rewards">
          <h4>Rewards</h4>
          <ul>
            {quest.rewards.map((reward) => (
              <li key={reward}>{reward}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function NoteList({ notes }) {
  return (
    <ul className="note-list">
      {notes.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  )
}
