FROM node:20-alpine

# Diretório de trabalho
WORKDIR /app

# Copia os arquivos da aplicação
COPY index.html .
COPY style.css .
COPY app.js .
COPY videos.json .
COPY server.js .

# Cria diretório para dados persistentes
RUN mkdir -p /data && \
    echo '{"watched":[]}' > /data/watched.json

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

EXPOSE 3000

CMD ["node", "server.js"]
