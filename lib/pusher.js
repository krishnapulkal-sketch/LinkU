import Pusher from 'pusher';

let pusherInstance = null;

export function getPusher() {
  if (!pusherInstance && process.env.PUSHER_APP_ID) {
    pusherInstance = new Pusher({
      appId:   process.env.PUSHER_APP_ID,
      key:     process.env.PUSHER_KEY,
      secret:  process.env.PUSHER_SECRET,
      cluster: process.env.PUSHER_CLUSTER || 'ap2',
      useTLS:  true,
    });
  }
  return pusherInstance;
}

export async function triggerMessage(conversationId, event, data) {
  const pusher = getPusher();
  if (!pusher) return; // Pusher not configured — graceful fallback (polling)
  try {
    await pusher.trigger(`conversation-${conversationId}`, event, data);
  } catch (err) {
    console.error('[Pusher]', err.message);
  }
}

export async function triggerUserEvent(userId, event, data) {
  const pusher = getPusher();
  if (!pusher) return;
  try {
    await pusher.trigger(`user-${userId}`, event, data);
  } catch (err) {
    console.error('[Pusher]', err.message);
  }
}
