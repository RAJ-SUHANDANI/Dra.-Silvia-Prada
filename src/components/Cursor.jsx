import { useEffect, useState } from 'react'

export default function Cursor({ className = '' }) {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isMobile = window.innerWidth < 768
    if (isMobile) return

    setVisible(true)

    let ringX = -100
    let ringY = -100

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      ringX += (e.clientX - ringX) * 0.15
      ringY += (e.clientY - ringY) * 0.15
      setRingPos({ x: ringX, y: ringY })
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  if (!visible) return null

  return (
    <>
      <div
        className={`pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference ${className}`}
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#C9A96E',
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)`,
          transition: 'width 0.15s, height 0.15s',
        }}
      />
      <div
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1.5px solid rgba(201, 169, 110, 0.3)',
          transform: `translate(${ringPos.x - 20}px, ${ringPos.y - 20}px)`,
        }}
      />
    </>
  )
}
