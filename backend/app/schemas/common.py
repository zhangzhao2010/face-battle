from typing import Generic, TypeVar, Optional, Any
from pydantic import BaseModel

T = TypeVar('T')

class APIResponse(BaseModel, Generic[T]):
    """通用API响应格式"""
    success: bool = True
    data: Optional[T] = None
    error: Optional[dict] = None
    
    @classmethod
    def success_response(cls, data: T) -> "APIResponse[T]":
        return cls(success=True, data=data)
    
    @classmethod
    def error_response(cls, code: str, message: str) -> "APIResponse[None]":
        return cls(
            success=False,
            error={"code": code, "message": message}
        )
