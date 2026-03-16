// src/components/Modal.tsx
interface IProps {
  titulo: string
  onCerrar: () => void
  children: React.ReactNode
}

export function Modal({ titulo, onCerrar, children }: IProps) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white', borderRadius: '8px',
        padding: '24px', width: '480px', maxWidth: '90vw',
        boxShadow: '0 4px 24px rgba(0,0,0,0.2)'
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: '20px'
        }}>
          <h2 style={{ fontSize: '18px', color: '#1F3864' }}>{titulo}</h2>
          <button
            onClick={onCerrar}
            style={{ background: 'none', fontSize: '20px', color: '#999' }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}