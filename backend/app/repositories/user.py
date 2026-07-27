from typing import Any, Dict, List, Optional


from app.core.firebase import get_db
from app.utils.constants import USERS




class UserRepository:
    def _col(self):
        return get_db().collection(USERS)


    def get(self, user_id: str) -> Optional[Dict[str, Any]]:
        snap = self._col().document(user_id).get()
        if not snap.exists:
            return None
        data = snap.to_dict() or {}
        data["id"] = snap.id
        return data


    def upsert(self, user_id: str, data: Dict[str, Any]) -> Dict[str, Any]:
        ref = self._col().document(user_id)
        ref.set(data, merge=True)
        snap = ref.get()
        out = snap.to_dict() or {}
        out["id"] = snap.id
        return out


    def all_ids(self) -> List[str]:
        return [doc.id for doc in self._col().stream()]




user_repository = UserRepository()
