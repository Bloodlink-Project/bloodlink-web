"""Bloodlink API server module."""

from dotenv import load_dotenv, find_dotenv

dotenv_path = find_dotenv()
load_dotenv(dotenv_path=dotenv_path)

from fastapi import FastAPI
from bloodlink_api.auth.routers.auth_router import auth_router

app = FastAPI()

app.include_router(auth_router)

@app.get("/")
async def health():
    """
    Health check endpoint.

    Returns:
        str: A string indicating the health status of the server.
    """

    return "Ok"
