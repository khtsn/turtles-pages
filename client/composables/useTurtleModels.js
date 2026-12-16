// The one place that decides which 3D file the viewer loads.
const DEFAULT_MODEL_URL = '/models/turtle-default.glb'

// Tokens that have their own 3D file, for example { 43: '/models/43.glb' }.
// Every other token shows the default Turtle.
const OWN_MODEL_URLS = {}

export default function useTurtleModels() {
  const getModel = (tokenId) => {
    const ownUrl = OWN_MODEL_URLS[tokenId]
    return ownUrl
      ? { url: ownUrl, alt: `3D model of Turtle #${tokenId}`, isDefault: false }
      : { url: DEFAULT_MODEL_URL, alt: '3D model of the default Turtle, a green turtle in a blue cap and black trousers', isDefault: true }
  }

  return { getModel }
}
