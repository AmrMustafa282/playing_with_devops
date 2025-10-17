# Stage 1: Build the app
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with NGINX
FROM nginx:latest
# Remove default nginx page
RUN rm -rf /usr/share/nginx/html/*
# Copy built files from Vite build stage
COPY --from=build /app/dist /usr/share/nginx/html
# Copy custom nginx config if needed (optional)
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
