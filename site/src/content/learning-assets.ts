import library from './demo-library.svg'
// Explicit local asset registry. Unknown assets never load from network.
export const learningAssets:Readonly<Record<string,string>>={'demo-library':library}
