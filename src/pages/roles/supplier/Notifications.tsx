import { useState } from 'react';
import PageHeader from '../../../components/common/PageHeader';
import AlertMessage from '../../../components/common/AlertMessage';
import { getNotifications, saveNotifications } from '../../../data';
import type { Notification } from '../../../types';

export default function Notifications() {
  const [notifications, setNotifications] = useState(getNotifications);
  const [alert, setAlert] = useState<string | null>(null);

  const markAsRead = (id: string) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    setNotifications(updated);
    saveNotifications(updated);
  };

  const markAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    saveNotifications(updated);
    setAlert('All notifications marked as read');
    setTimeout(() => setAlert(null), 3000);
  };

  const typeIcons: Record<Notification['type'], string> = {
    info: 'ℹ️', warning: '⚠️', success: '✅', error: '❌',
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="page-shell">
      <PageHeader
        title="Notifications"
        description={`${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`}
        actions={unreadCount > 0 ? <button onClick={markAllRead} className="btn-secondary">Mark All Read</button> : undefined}
      />
      {alert && <AlertMessage type="success" message={alert} onClose={() => setAlert(null)} />}
      <div className="space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            onClick={() => !notification.read && markAsRead(notification.id)}
            className={`card cursor-pointer transition hover:shadow-md ${!notification.read ? 'border-l-4 border-l-primary-500 bg-primary-50/30' : ''}`}
          >
            <div className="flex items-start gap-3">
              <span className="text-xl">{typeIcons[notification.type]}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className={`font-medium ${!notification.read ? 'text-slate-900' : 'text-slate-600'}`}>{notification.title}</p>
                  <span className="text-xs text-slate-400">{notification.createdAt}</span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{notification.message}</p>
              </div>
              {!notification.read && <span className="h-2 w-2 rounded-full bg-primary-500 flex-shrink-0 mt-2" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
