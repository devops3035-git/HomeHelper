from typing import Any, Dict, List


from app.repositories.base import SubCollectionRepository
from app.utils.constants import DEVICES




class DeviceRepository(SubCollectionRepository):
    """FCM registration tokens. Doc id is the token itself, so re-registering is idempotent."""


    collection = DEVICES


    def tokens_for(self, user_id: str) -> List[str]:
        return [d["id"] for d in self.list(user_id)]


    def register(self, user_id: str, token: str, data: Dict[str, Any]) -> Dict[str, Any]:
        return self.set(user_id, token, data, merge=True)




device_repository = DeviceRepository()
