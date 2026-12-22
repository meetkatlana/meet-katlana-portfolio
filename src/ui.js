export function setup() {
  const byId = id => document.getElementById(id)
  const copy = byId('copy')
  copy.onclick = async () => {
    const address = document.querySelector('.contact .row a')
    try {
      await navigator.clipboard.writeText(address.textContent)
      copy.textContent = 'Copied!'
    } catch {
      const selection = window.getSelection()
      selection.selectAllChildren(address)
      copy.textContent = 'Email selected'
    }
    setTimeout(()=>copy.textContent='Copy email',2200)
  }
}
