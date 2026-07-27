"""Thin Firestore data-access layer.


Everything a user owns lives under users/{uid}/... so ownership is structural,
not a filter we can forget to apply. Swapping Firestore for another store means
rewriting only this package.
"""
from typing import Any, Dict, List, Optional


from google.cloud.firestore_v1 import FieldFilter


from app.core.firebase import get_db
from app.utils.constants import USERS




def _with_id(snapshot) -> Dict[str, Any]:
    data = snapshot.to_dict() or {}
    data["id"] = snapshot.id
    return data




class SubCollectionRepository:
    """CRUD against users/{user_id}/{collection}."""


    collection: str = ""


    def _col(self, user_id: str):
        return get_db().collection(USERS).document(user_id).collection(self.collection)


    def create(self, user_id: str, data: Dict[str, Any], doc_id: Optional[str] = None) -> Dict[str, Any]:
        ref = self._col(user_id).document(doc_id) if doc_id else self._col(user_id).document()
        ref.set(data)
        return _with_id(ref.get())


    def get(self, user_id: str, doc_id: str) -> Optional[Dict[str, Any]]:
        snap = self._col(user_id).document(doc_id).get()
        return _with_id(snap) if snap.exists else None


    def update(self, user_id: str, doc_id: str, data: Dict[str, Any]) -> Dict[str, Any]:
        ref = self._col(user_id).document(doc_id)
        ref.update(data)
        return _with_id(ref.get())


    def set(self, user_id: str, doc_id: str, data: Dict[str, Any], merge: bool = True) -> Dict[str, Any]:
        ref = self._col(user_id).document(doc_id)
        ref.set(data, merge=merge)
        return _with_id(ref.get())


    def delete(self, user_id: str, doc_id: str) -> None:
        self._col(user_id).document(doc_id).delete()


    def list(
        self,
        user_id: str,
        filters: Optional[List[tuple]] = None,
        order_by: Optional[str] = None,
        descending: bool = True,
        limit: Optional[int] = None,
        offset: int = 0,
    ) -> List[Dict[str, Any]]:
        from google.cloud.firestore_v1 import Query


        query = self._col(user_id)
        for field, op, value in filters or []:
            query = query.where(filter=FieldFilter(field, op, value))
        if order_by:
            direction = Query.DESCENDING if descending else Query.ASCENDING
            query = query.order_by(order_by, direction=direction)
        if offset:
            query = query.offset(offset)
        if limit:
            query = query.limit(limit)
        return [_with_id(doc) for doc in query.stream()]


    def count(self, user_id: str, filters: Optional[List[tuple]] = None) -> int:
        query = self._col(user_id)
        for field, op, value in filters or []:
            query = query.where(filter=FieldFilter(field, op, value))
        return len(list(query.stream()))
