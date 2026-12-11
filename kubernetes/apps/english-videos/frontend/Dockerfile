# Multi-stage build para imagem menor
FROM node:20-alpine AS builder
WORKDIR /build
COPY videos.json .
RUN node -e "fs=require('fs');fs.writeFileSync('v.json',JSON.stringify(JSON.parse(fs.readFileSync('videos.json'))))"

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /build/v.json videos.json
COPY server.js index.html style.css app.js ./
RUN mkdir -p /data && echo '{"watched":[]}' > /data/watched.json
EXPOSE 3000
CMD ["node","server.js"]
