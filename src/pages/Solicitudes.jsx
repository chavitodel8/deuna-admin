import { useState, useEffect } from 'react'
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase'
import styles from './Solicitudes.module.css'

const ESTADOS = { pendiente: 'Pendiente', aprobado: 'Aprobado', rechazado: 'Rechazado' }

export default function Solicitudes() {
  const [solicitudes, setSolicitudes] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(null)

  useEffect(() => {
    const q = query(
      collection(db, 'solicitudes_negocios'),
      orderBy('createdAt', 'desc')
    )
    const unsub = onSnapshot(q, (snap) => {
      setSolicitudes(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })
    return () => unsub()
  }, [])

  const setEstado = async (id, estado) => {
    setUpdating(id)
    try {
      await updateDoc(doc(db, 'solicitudes_negocios', id), {
        estado,
        updatedAt: serverTimestamp(),
      })
    } catch (e) {
      console.error(e)
    } finally {
      setUpdating(null)
    }
  }

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <span>Cargando solicitudes...</span>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h2>Solicitudes de negocios</h2>
        <p className={styles.muted}>
          Las solicitudes que envíen desde la app aparecen aquí. Aprueba o rechaza cada una.
        </p>
      </div>

      {solicitudes.length === 0 ? (
        <div className={styles.empty}>
          <p>Aún no hay solicitudes.</p>
          <p className={styles.muted}>Cuando alguien envíe una desde la app, se mostrará aquí.</p>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Nombre / Negocio</th>
                <th>Contacto</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((s) => (
                <tr key={s.id}>
                  <td className={styles.date}>
                    {s.createdAt?.toDate?.()?.toLocaleDateString('es') ?? '—'}
                  </td>
                  <td>
                    <strong>{s.nombreNegocio || s.nombre || '—'}</strong>
                    {(s.nombreResponsable || s.contactoNombre) && (
                      <div className={styles.muted}>
                        {s.nombreResponsable || s.contactoNombre}
                      </div>
                    )}
                  </td>
                  <td>
                    <div>{s.email || '—'}</div>
                    {s.telefono && <div className={styles.muted}>{s.telefono}</div>}
                  </td>
                  <td>{s.tipoNegocio || s.tipo || '—'}</td>
                  <td>
                    <span className={`${styles.badge} ${styles[s.estado] || styles.pendiente}`}>
                      {ESTADOS[s.estado] || 'Pendiente'}
                    </span>
                  </td>
                  <td>
                    {s.estado === 'pendiente' && (
                      <div className={styles.actions}>
                        <button
                          type="button"
                          className={styles.btnAprobar}
                          onClick={() => setEstado(s.id, 'aprobado')}
                          disabled={updating === s.id}
                        >
                          {updating === s.id ? '...' : 'Aprobar'}
                        </button>
                        <button
                          type="button"
                          className={styles.btnRechazar}
                          onClick={() => setEstado(s.id, 'rechazado')}
                          disabled={updating === s.id}
                        >
                          Rechazar
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
