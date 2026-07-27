from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer


from app.core.exceptions import AuthError
from app.services.auth_service import auth_service


bearer_scheme = HTTPBearer(auto_error=False)




def get_current_user_id(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> str:
    if credentials is None or not credentials.credentials:
        raise AuthError("Sign in to continue.")
    return auth_service.current_user_id(credentials.credentials)
