import { useEffect, useState } from 'react'
import api from '../utils/api'
import logAction from '../utils/logger'

function normalizeNotifications(data) {
  const items = Array.isArray(data) ? data : data?.notifications || data?.data || []

  return items.map((notification, index) => ({
    id: notification.id || notification._id || index,
    type: notification.type || 'message',
    message: notification.message || notification.title || notification.body || '',
    read: Boolean(notification.read || notification.isRead),
    timestamp:
      notification.timestamp ||
      notification.createdAt ||
      notification.time ||
      new Date().toISOString(),
  }))
}

export default function useNotifications(token, type = 'all') {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function getNotifications() {
      setLoading(true)
      setError('')

      try {
        const response = await api.get('/notifications', {
          headers: { Authorization: `Bearer ${token}` },
          params: type === 'all' ? {} : { type },
        })

        if (active) {
          setNotifications(normalizeNotifications(response.data))
          await logAction(token, 'api', 'Fetched notifications')
        }
      } catch (err) {
        if (active) {
          setNotifications([])
          setError(err.response?.data?.message || 'Failed to fetch notifications.')
          await logAction(token, 'api', 'Failed to fetch notifications')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    getNotifications()

    return () => {
      active = false
    }
  }, [token, type])

  const markAsRead = async (id) => {
    setNotifications((items) =>
      items.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    )

    await logAction(token, 'component', `Marked notification ${id} as read`)
  }

  return { notifications, setNotifications, loading, error, markAsRead }
}
