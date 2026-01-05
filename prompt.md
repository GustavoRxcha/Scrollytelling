Atue como um Especialista em Front-end e Animações Interativas.

OBJETIVO:
Implementar uma nova seção de "Scrollytelling" (Vídeo controlado por Scroll) dentro do projeto existente.
Esta seção deve funcionar como um componente independente, podendo ser inserida em qualquer parte da Landing Page (seja no topo, meio ou fim).

ANÁLISE DE CONTEXTO (IMPORTANTE):
1. Analise a estrutura de arquivos atual e o framework de estilos em uso (analise se há classes utilitárias como Tailwind CSS presentes).
2. Utilize a sintaxe e os padrões já estabelecidos no projeto para criar essa nova seção.

ESTRUTURA DO COMPONENTE (Arquitetura Visual):
Crie uma estrutura de container que suporte a técnica de "Sticky Scrolling":
1. Container Pai (Track): Um elemento com altura expandida (ex: 300vh ou 400vh) que servirá como "trilho" para o scroll.
2. Container Fixo (Sticky Viewport): Um elemento filho que ocupa 100% da tela (`100vh`) e permanece fixo ("sticky") no topo da janela ENQUANTO o usuário percorre o Container Pai.
3. Elemento de Mídia: O tag `<video>` inserido dentro do viewport, cobrindo a área (object-fit cover), centralizado e mudo.

LÓGICA DE INTERAÇÃO (Scrubbing Relativo):
Implemente a lógica de controle de playback via script cliente (Client-Side Scripting):
1. Detecção de Limites: A animação deve ser calculada baseada na posição do Container Pai em relação à janela (viewport), e não no scroll global da página.
2. Mapeamento:
   - Quando o topo do Container Pai atinge o topo da tela -> Vídeo em 0%.
   - Conforme o usuário desce pelo "trilho" -> Vídeo avança proporcionalmente.
   - Quando o fundo do Container Pai atinge o topo da tela (fim da seção) -> Vídeo em 100% (e a página continua o scroll normal para a próxima seção).
3. Performance: Utilize métodos eficientes (como requestAnimationFrame) para garantir que a atualização dos frames seja suave e não trave a rolagem.

AÇÃO:
Gere o código completo (Marcação, Estilos e Script) necessário para inserir esta seção no arquivo atual, respeitando as tecnologias já detectadas no projeto.