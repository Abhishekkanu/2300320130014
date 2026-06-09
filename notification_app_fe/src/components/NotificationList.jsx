import NotificationCard from './NotificationCard'

function NotificationList({ notifications, onRead }) {
  if (notifications.length === 0) {
    return <p className="empty">No notifications found.</p>
  }

  return (
    <div className="notification-list">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          onRead={onRead}
        />
      ))}
    </div>
  )
}

export default NotificationList
