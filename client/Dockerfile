# =====================================================================
# Stage 1 — Build the React app
# =====================================================================
FROM node:18-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

# --------------------------------------------------------------------
# ARG — receives the value passed from docker-compose build args.
#        Available ONLY during this build stage.
# ENV — bakes it into the environment so that when CRA runs
#        'npm run build', it can find REACT_APP_API_URL and embed
#        it into the compiled JS bundle.
#
# This MUST come before 'npm run build'. CRA reads REACT_APP_*
# variables at compile time and replaces them in the code.
# --------------------------------------------------------------------
ARG REACT_APP_API_URL
ENV REACT_APP_API_URL=$REACT_APP_API_URL

# CRA production build → outputs to /app/build
RUN npm run build

# =====================================================================
# Stage 2 — Serve with Nginx
# =====================================================================
FROM nginx:alpine

COPY --from=builder /app/build /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]