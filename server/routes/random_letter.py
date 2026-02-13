from __future__ import annotations

import random
import string

from fastapi import APIRouter

from ..models import RandomLetterResponse

router = APIRouter(tags=["meta"])


# GET /random-letter
# Returns a JSON object containing a single random uppercase letter (A-Z).
#
# Request:
#   Method: GET
#   Path:   /api/v1/random-letter
#   Body:   None
#   Auth:   None required
#
# Response (200 OK):
#   {
#     "letter": "X"   // single uppercase ASCII letter A-Z
#   }
@router.get("/random-letter", response_model=RandomLetterResponse)
def random_letter() -> RandomLetterResponse:
    # Pick one random uppercase letter from A-Z
    letter = random.choice(string.ascii_uppercase)
    return RandomLetterResponse(letter=letter)
