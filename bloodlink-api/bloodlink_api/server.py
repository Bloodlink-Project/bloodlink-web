"""Bloodlink API server module."""

from fastapi import FastAPI

app = FastAPI()


@app.get("/")
async def health():
    """
    Health check endpoint.

    Returns:
        str: A string indicating the health status of the server.
    """

    return "Ok"
