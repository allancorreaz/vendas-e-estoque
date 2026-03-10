import { useEffect } from 'react';

export function Notification({ message, type }: { message: string; type?: 'success' | 'warning' | 'info' }) {
  useEffect(() => {
    if (message) {
      // Pode adicionar animação ou som
    }
  }, [message]);

  if (!message) return null;

  return (
    <div className={`fixed top-4 right-4 px-4 py-2 rounded shadow-lg bg-${type || 'info'}-500 text-white animate-fadeInBody`}>
      {message}
    </div>
  );
}
