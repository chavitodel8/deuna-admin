import { Outlet, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'
import styles from './Layout.module.css'

export default function Layout() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/login')
  }

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.logo}>De-Una · Admin</h1>
          <div className={styles.userRow}>
            <span className={styles.email}>{auth.currentUser?.email}</span>
            <button type="button" onClick={handleLogout} className={styles.logout}>
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
