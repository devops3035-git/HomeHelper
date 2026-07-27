"""Single Firebase Admin app instance shared by the whole backend."""
import os


import firebase_admin
from firebase_admin import auth as fb_auth
from firebase_admin import credentials, firestore, messaging


from app.core.config import settings
from app.core.logging import get_logger


logger = get_logger(__name__)


_app = None
_db = None




def init_firebase() -> None:
    global _app, _db
    if _app is not None:
        return


    path = settings.FIREBASE_CREDENTIALS_PATH
    if not os.path.exists(path):
        raise RuntimeError(
            f"Firebase service account file not found at '{path}'. "
            "Download it from Firebase Console > Project settings > Service accounts "
            "and set FIREBASE_CREDENTIALS_PATH in backend/.env"
        )


    cred = credentials.Certificate(path)
    _app = firebase_admin.initialize_app(cred)
    _db = firestore.client()
    logger.info("Firebase Admin initialised (project=%s)", settings.FIREBASE_PROJECT_ID)




def get_db():
    if _db is None:
        init_firebase()
    return _db




def get_auth():
    if _app is None:
        init_firebase()
    return fb_auth




def get_messaging():
    if _app is None:
        init_firebase()
    return messaging
