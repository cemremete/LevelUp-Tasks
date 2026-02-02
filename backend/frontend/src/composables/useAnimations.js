import { ref } from 'vue'

export function useAnimations() {
  const showLevelUp = ref(false)
  const levelUpValue = ref(0)
  const xpParticles = ref([])

  function triggerLevelUp(newLevel) {
    levelUpValue.value = newLevel
    showLevelUp.value = true
    
    setTimeout(() => {
      showLevelUp.value = false
    }, 2000)
  }

  function createXpParticle(amount, x, y) {
    const id = Date.now() + Math.random()
    xpParticles.value.push({
      id,
      amount,
      x,
      y
    })

    setTimeout(() => {
      xpParticles.value = xpParticles.value.filter(p => p.id !== id)
    }, 1000)
  }

  function triggerConfetti() {
    // simple confetti effect - could use a library for better effect
    const colors = ['#FFB84D', '#7ED957', '#FF6EC7', '#9D7FF5', '#6DD5ED']
    const container = document.createElement('div')
    container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;overflow:hidden;'
    document.body.appendChild(container)

    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div')
      confetti.style.cssText = `
        position: absolute;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}%;
        top: -10px;
        border-radius: 50%;
        animation: confetti-fall ${2 + Math.random() * 2}s linear forwards;
      `
      container.appendChild(confetti)
    }

    setTimeout(() => {
      container.remove()
    }, 4000)
  }

  return {
    showLevelUp,
    levelUpValue,
    xpParticles,
    triggerLevelUp,
    createXpParticle,
    triggerConfetti
  }
}
