from fastapi.testclient import TestClient
from bloodlink_api.server import app

client = TestClient(app)


def test_read_health():
    """Test the health endpoint"""

    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == "Ok"
