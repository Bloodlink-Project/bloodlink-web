# Setup

## Install dependencies

`poetry install`

## Active virtual env shell

`poetry shell`

## Run the project

`uvicorn bloodlink_api.server:app --reload`

## Swagger Docs

`localhost:8000/docs`

# Migrations

### Create Migration

`alembic revision --autogenerate -m "<migration message>"`

### Apply Migrations

`alembic upgrade head`
