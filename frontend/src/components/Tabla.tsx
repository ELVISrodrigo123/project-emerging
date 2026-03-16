// src/components/Tabla.tsx
interface IProps<T> {
  columnas: { key: keyof T | string; label: string }[]
  datos: T[]
  onEditar?: (item: T) => void
  onEliminar?: (item: T) => void
  renderCell?: (key: string, item: T) => React.ReactNode
}

export function Tabla<T extends { id: number }>({
  columnas,
  datos,
  onEditar,
  onEliminar,
  renderCell
}: IProps<T>) {
  if (datos.length === 0) {
    return (
      <p style={{ textAlign: 'center', padding: '24px', color: '#999' }}>
        No hay datos para mostrar
      </p>
    )
  }

  return (
    <table>
      <thead>
        <tr>
          {columnas.map(col => (
            <th key={col.key as string}>{col.label}</th>
          ))}
          {(onEditar || onEliminar) && <th>Acciones</th>}
        </tr>
      </thead>
      <tbody>
        {datos.map(item => (
          <tr key={item.id}>
            {columnas.map(col => (
              <td key={col.key as string}>
                {renderCell
                  ? renderCell(col.key as string, item)
                  : String((item as any)[col.key] ?? '')}
              </td>
            ))}
            {(onEditar || onEliminar) && (
              <td style={{ display: 'flex', gap: '8px' }}>
                {onEditar && (
                  <button
                    onClick={() => onEditar(item)}
                    style={{ background: '#2E5090', color: 'white' }}
                  >
                    Editar
                  </button>
                )}
                {onEliminar && (
                  <button
                    onClick={() => onEliminar(item)}
                    style={{ background: '#cc3333', color: 'white' }}
                  >
                    Eliminar
                  </button>
                )}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  )
}