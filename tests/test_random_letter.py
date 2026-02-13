from __future__ import annotations

import string

from starlette.testclient import TestClient

from server.app import app

client = TestClient(app)

ENDPOINT = "/api/v1/random-letter"


def test_random_letter_returns_200() -> None:
    """Endpoint responds with HTTP 200 and a JSON body."""
    response = client.get(ENDPOINT)
    assert response.status_code == 200


def test_random_letter_is_single_uppercase() -> None:
    """The returned letter is always a single uppercase A-Z character."""
    for _ in range(50):
        data = client.get(ENDPOINT).json()
        letter = data["letter"]
        assert len(letter) == 1
        assert letter in string.ascii_uppercase


def test_random_letter_response_shape() -> None:
    """Response JSON contains exactly the key 'letter'."""
    data = client.get(ENDPOINT).json()
    assert set(data.keys()) == {"letter"}


def test_random_letter_no_auth_required() -> None:
    """Endpoint is accessible without any authentication headers or tokens."""
    response = client.get(ENDPOINT, headers={})
    assert response.status_code == 200
    assert "letter" in response.json()
