# Multi-stage Docker build for CampusStock Web App & Backend

# Stage 1: Build Frontend React App
FROM node:20-alpine AS frontend-builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Python Flask API Server & Production Bundle Host
FROM python:3.11-slim
WORKDIR /app

# Install Python dependencies
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Copy Flask backend and built frontend static assets
COPY backend/ ./backend/
COPY --from=frontend-builder /app/dist ./dist

ENV PORT=5000
EXPOSE 5000

CMD ["python", "backend/app.py"]
