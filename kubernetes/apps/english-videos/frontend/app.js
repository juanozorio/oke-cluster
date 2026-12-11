// Estado da aplicação
let allVideos = [];
let filteredVideos = [];
let watchedVideos = new Set();

// Carrega vídeos assistidos do servidor
async function loadWatchedVideos() {
    try {
        const response = await fetch('/api/watched');
        const data = await response.json();
        if (data.watched) {
            watchedVideos = new Set(data.watched);
        }
    } catch (error) {
        console.error('Erro ao carregar vídeos assistidos:', error);
    }
}

// Salva vídeos assistidos no servidor
async function saveWatchedVideos() {
    try {
        await fetch('/api/watched', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ watched: [...watchedVideos] }),
        });
    } catch (error) {
        console.error('Erro ao salvar vídeos assistidos:', error);
    }
}

// Extrai o ID do vídeo do YouTube da URL
function getVideoId(url) {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
    return match ? match[1] : null;
}

// Gera uma chave única para cada vídeo
function getVideoKey(video) {
    return `${video.level}-${video.title}-${video.creator}`;
}

// Carrega os vídeos do JSON
async function loadVideos() {
    try {
        const response = await fetch('videos.json');
        allVideos = await response.json();
        filterVideos();
        updateStats();
    } catch (error) {
        console.error('Erro ao carregar vídeos:', error);
        document.getElementById('videos-container').innerHTML = 
            '<p style="text-align: center; color: red;">Erro ao carregar vídeos.</p>';
    }
}

// Filtra os vídeos baseado nos controles
function filterVideos() {
    const selectedLevels = Array.from(document.querySelectorAll('.level-btn input:checked'))
        .map(input => input.value);
    
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const showOnlyUnwatched = document.getElementById('show-watched').checked;

    filteredVideos = allVideos.filter(video => {
        // Filtro de nível
        if (!selectedLevels.includes(video.level)) return false;

        // Filtro de busca
        if (searchTerm && 
            !video.title.toLowerCase().includes(searchTerm) &&
            !video.creator.toLowerCase().includes(searchTerm)) {
            return false;
        }

        // Filtro de assistidos
        if (showOnlyUnwatched && watchedVideos.has(getVideoKey(video))) {
            return false;
        }

        return true;
    });

    renderVideos();
    updateStats();
}

// Renderiza os vídeos na página
function renderVideos() {
    const container = document.getElementById('videos-container');
    const noResults = document.getElementById('no-results');

    if (filteredVideos.length === 0) {
        container.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    container.style.display = 'grid';
    noResults.style.display = 'none';

    // Agrupa vídeos por nível para melhor organização
    const videosByLevel = filteredVideos.reduce((acc, video) => {
        if (!acc[video.level]) acc[video.level] = [];
        acc[video.level].push(video);
        return acc;
    }, {});

    // Ordena os níveis
    const sortedLevels = Object.keys(videosByLevel).sort();

    container.innerHTML = sortedLevels.map(level => {
        const videos = videosByLevel[level];
        return videos.map(video => createVideoCard(video)).join('');
    }).join('');

    // Adiciona event listeners para os botões de watched
    document.querySelectorAll('.btn-watched').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const videoKey = btn.dataset.videoKey;
            toggleWatched(videoKey, btn);
        });
    });
}

// Cria o card HTML de um vídeo
function createVideoCard(video) {
    const videoKey = getVideoKey(video);
    const isWatched = watchedVideos.has(videoKey);
    const videoId = getVideoId(video.youtubeUrl);
    const thumbnailUrl = videoId 
        ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`
        : '';

    return `
        <div class="video-card ${isWatched ? 'watched' : ''}" data-video-key="${videoKey}">
            <div class="video-thumbnail">
                ${thumbnailUrl ? `<img src="${thumbnailUrl}" alt="${video.title}">` : ''}
                <div class="play-icon">▶</div>
                <div class="video-level">${video.level.toUpperCase()}</div>
            </div>
            <div class="video-info">
                <h3 class="video-title">${video.title}</h3>
                <div class="video-creator">${video.creator}</div>
                <div class="video-actions">
                    ${video.youtubeUrl ? 
                        `<a href="${video.youtubeUrl}" target="_blank" class="btn btn-primary">
                            Assistir
                        </a>` : 
                        '<span class="btn" style="background: #ccc; cursor: not-allowed;">Sem link</span>'
                    }
                    <button class="btn btn-watched ${isWatched ? 'active' : ''}" 
                            data-video-key="${videoKey}">
                        ${isWatched ? '✓ Assistido' : 'Marcar'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Alterna o estado de assistido de um vídeo
function toggleWatched(videoKey, btn) {
    if (watchedVideos.has(videoKey)) {
        watchedVideos.delete(videoKey);
        btn.classList.remove('active');
        btn.textContent = 'Marcar';
        btn.closest('.video-card').classList.remove('watched');
    } else {
        watchedVideos.add(videoKey);
        btn.classList.add('active');
        btn.textContent = '✓ Assistido';
        btn.closest('.video-card').classList.add('watched');
    }
    saveWatchedVideos();
    updateStats();

    // Se o filtro "apenas não assistidos" está ativo, re-filtra
    if (document.getElementById('show-watched').checked) {
        filterVideos();
    }
}

// Atualiza as estatísticas
function updateStats() {
    document.getElementById('total-videos').textContent = filteredVideos.length;
    
    // Conta quantos dos vídeos filtrados estão assistidos
    const watchedCount = filteredVideos.filter(video => 
        watchedVideos.has(getVideoKey(video))
    ).length;
    
    document.getElementById('watched-count').textContent = watchedCount;
}

// Inicializa a aplicação
document.addEventListener('DOMContentLoaded', async () => {
    await loadWatchedVideos();
    await loadVideos();

    // Event listeners para os filtros
    document.querySelectorAll('.level-btn input').forEach(checkbox => {
        checkbox.addEventListener('change', filterVideos);
    });

    document.getElementById('search').addEventListener('input', filterVideos);
    document.getElementById('show-watched').addEventListener('change', filterVideos);
});
