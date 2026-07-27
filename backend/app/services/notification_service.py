"""Push delivery over Firebase Cloud Messaging."""
from typing import Dict, List


from app.core.firebase import get_messaging
from app.core.logging import get_logger
from app.repositories.device import device_repository


logger = get_logger(__name__)




class NotificationService:
    def send_to_user(
        self, user_id: str, title: str, body: str, data: Dict[str, str] | None = None
    ) -> int:
        tokens: List[str] = device_repository.tokens_for(user_id)
        if not tokens:
            logger.debug("No devices registered for %s — skipping push", user_id)
            return 0


        messaging = get_messaging()
        message = messaging.MulticastMessage(
            tokens=tokens,
            notification=messaging.Notification(title=title, body=body),
            data={k: str(v) for k, v in (data or {}).items()},
            android=messaging.AndroidConfig(
                priority="high",
                notification=messaging.AndroidNotification(
                    channel_id="home_helper_reminders", sound="default"
                ),
            ),
            apns=messaging.APNSConfig(
                payload=messaging.APNSPayload(aps=messaging.Aps(sound="default"))
            ),
        )


        response = messaging.send_each_for_multicast(message)


        # Prune tokens the device no longer honours.
        for token, result in zip(tokens, response.responses):
            if not result.success:
                logger.info("Dropping stale FCM token for %s: %s", user_id, result.exception)
                device_repository.delete(user_id, token)


        return response.success_count




notification_service = NotificationService()
