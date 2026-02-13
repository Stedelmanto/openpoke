from __future__ import annotations

from typing import List

from pydantic import BaseModel


class HealthResponse(BaseModel):
    ok: bool
    service: str
    version: str


class RootResponse(BaseModel):
    status: str
    service: str
    version: str
    endpoints: List[str]


class SetTimezoneRequest(BaseModel):
    timezone: str


class SetTimezoneResponse(BaseModel):
    ok: bool = True
    timezone: str


# Response shape for the GET /random-letter endpoint.
# Contains a single uppercase letter (A-Z) chosen at random.
class RandomLetterResponse(BaseModel):
    # A single uppercase ASCII letter from A to Z.
    letter: str
