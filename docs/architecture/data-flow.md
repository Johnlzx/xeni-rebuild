# Data Flow

Channels and uploads enter through `apps/api`, async processing runs through `apps/worker`, and `apps/web` consumes API/query results only.
