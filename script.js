document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('scroll-video');
    
    // Variáveis para controle de frame e suavização
    // O requestAnimationFrame é usado para desvincular o evento de scroll 
    // da atualização visual, melhorando a performance.
    let isScrolling = false;

    // Função principal de atualização do vídeo
    function updateVideoTime() {
        if (!video.duration || isNaN(video.duration)) {
            // Se os metadados não carregaram, tenta no próximo frame
            requestAnimationFrame(updateVideoTime);
            return;
        }

        // Altura total rolável = Altura do Body - Altura da Janela
        const totalScrollableHeight = document.body.scrollHeight - window.innerHeight;
        
        // Posição atual do scroll
        const currentScrollPosition = window.scrollY;

        // Porcentagem de progresso (0 a 1)
        // Math.max e Math.min garantem que o valor fique entre 0 e 1
        let scrollProgress = Math.max(0, Math.min(1, currentScrollPosition / totalScrollableHeight));

        // Calcula o tempo do vídeo baseado no progresso
        // Se o video tem 10s e scroll é 50%, targetTime = 5s
        const targetTime = video.duration * scrollProgress;

        // Verifica se a mudança é significativa para evitar micro-bips de áudio (se houvesse)
        // ou processamento desnecessário
        if (Math.abs(video.currentTime - targetTime) > 0.05) {
             video.currentTime = targetTime;
        }

        isScrolling = false;
    }

    // Ouve o evento de scroll
    window.addEventListener('scroll', () => {
        // Se já houver um frame agendado, não agenda outro
        if (!isScrolling) {
            window.requestAnimationFrame(updateVideoTime);
            isScrolling = true;
        }
    });

    // Otimização: Carrega metadados forçadamente se necessário
    if (video.readyState >= 1) {
        // Metadados já carregados
    } else {
        video.addEventListener('loadedmetadata', () => {
             // Pronto para começar
             updateVideoTime();
        });
    }

    // Tratamento para redimensionamento de janela (recalcula alturas se necessário)
    window.addEventListener('resize', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(updateVideoTime);
            isScrolling = true;
        }
    });
});
