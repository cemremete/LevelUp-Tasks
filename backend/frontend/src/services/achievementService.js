// achievement utilities

export function getRarityColor(rarity) {
  const colors = {
    common: 'text-green-400 border-green-400/50',
    rare: 'text-blue-400 border-blue-400/50',
    epic: 'text-purple-400 border-purple-400/50',
    legendary: 'text-yellow-400 border-yellow-400/50'
  }
  return colors[rarity] || 'text-gray-400'
}

export function getRarityGlow(rarity) {
  const glows = {
    common: 'shadow-[0_0_10px_rgba(74,222,128,0.3)]',
    rare: 'shadow-[0_0_15px_rgba(96,165,250,0.4)]',
    epic: 'shadow-[0_0_20px_rgba(168,85,247,0.5)]',
    legendary: 'shadow-[0_0_25px_rgba(250,204,21,0.6)]'
  }
  return glows[rarity] || ''
}

export function getRarityBg(rarity) {
  const bgs = {
    common: 'bg-green-500/10',
    rare: 'bg-blue-500/10',
    epic: 'bg-purple-500/10',
    legendary: 'bg-yellow-500/10'
  }
  return bgs[rarity] || 'bg-gray-500/10'
}
