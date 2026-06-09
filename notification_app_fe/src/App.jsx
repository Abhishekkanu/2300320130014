import { useState } from 'react'
import NotificationList from './components/NotificationList'
import useNotifications from './hooks/useNotifications'
import './styles/notification.css'

const TOKEN = 'xxxxx'

function App() {
  const [type, setType] = useState('all')
  const { notifications, setNotifications, loading, error, markAsRead } =
    useNotifications(TOKEN, type)

  const unread = notifications.filter((n) => !n.read).length
  const read = notifications.filter((n) => n.read).length
  const total = notifications.length

  const markAllAsRead = () => {
    setNotifications((items) =>
      items.map((notification) => ({ ...notification, read: true })),
    )
  }

  return (
    <main className="app-shell">
      <section className="dashboard">
        <div className="header">
          <div>
            <p className="eyebrow">Notification Center</p>
            <h1>Notifications</h1>
          </div>
          <button className="secondary-btn" type="button" onClick={markAllAsRead}>
            Mark all read
          </button>
        </div>

        <div className="stats">
          <div>
            <span>{total}</span>
            <p>Total</p>
          </div>
          <div>
            <span>{unread}</span>
            <p>Unread</p>
          </div>
          <div>
            <span>{read}</span>
            <p>Read</p>
          </div>
        </div>

        <div className="filters" aria-label="Notification type filters">
          {['all', 'alert', 'message', 'event'].map((filter) => (
            <button
              className={type === filter ? 'active' : ''}
              key={filter}
              type="button"
              onClick={() => setType(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {error && <p className="error">{error}</p>}
        {loading ? (
          <p className="loading">Loading notifications...</p>
        ) : (
          <NotificationList
            notifications={notifications}
            onRead={markAsRead}
          />
        )}
      </section>
    </main>
  )
}

export default App
