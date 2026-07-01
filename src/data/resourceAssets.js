const iconModules = import.meta.glob('../assets/resource-icon/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const imageModules = import.meta.glob('../assets/resource-image/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const planetModules = import.meta.glob('../assets/planet-icon/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const iconsByFileName = buildAssetMap(iconModules)
const imagesByFileName = buildAssetMap(imageModules)
const planetsByFileName = buildAssetMap(planetModules)

export function getResourceIcon(fileName) {
  return iconsByFileName[fileName]
}

export function getResourceImage(fileName) {
  return imagesByFileName[fileName]
}

export function getPlanetIcon(fileName) {
  return planetsByFileName[fileName]
}

function buildAssetMap(modules) {
  return Object.fromEntries(
    Object.entries(modules).map(([path, url]) => {
      const fileName = path.split('/').at(-1)
      return [fileName, url]
    }),
  )
}
