"""Bloodlink API server module."""

from dotenv import load_dotenv, find_dotenv

dotenv_path = find_dotenv()
load_dotenv(dotenv_path=dotenv_path)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from bloodlink_api.user.routers.user_router import user_router
from bloodlink_api.auth.routers.auth_router import auth_router
from bloodlink_api.donation.routers.donation_router import donation_router

app = FastAPI()

origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_router)
app.include_router(donation_router)
app.include_router(user_router)


@app.get("/")
async def health():
    """
    Health check endpoint.

    Returns:
        str: A string indicating the health status of the server.
    """

    return "Ok"
