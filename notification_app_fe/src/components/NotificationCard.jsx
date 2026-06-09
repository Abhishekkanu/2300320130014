function NotificationCard({ notification, onRead }) {
  return (
    <article className={`card ${notification.read ? 'read' : 'unread'}`}>
      <div className="card-top">
        <span className={`type ${notification.type}`}>{notification.type}</span>
        <small>{new Date(notification.timestamp).toLocaleString()}</small>
      </div>
      <p>{notification.message}</p>
      {!notification.read && (
        <button type="button" onClick={() => onRead(notification.id)}>
          Mark read
        </button>
      )}
    </article>
  )
}

export default NotificationCard
