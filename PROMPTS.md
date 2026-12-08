# ArquiDecor: prompts de fotos e vídeos (conceito "Prancha de marcenaria")

Ferramentas: **Google Flow** (imagem: Nano Banana / Imagen; vídeo: Veo) ou **Seedance**.
Os prompts estão em inglês porque esses modelos respondem melhor assim. A explicação está em português.

## Regras antes de gerar
1. **Projeto entregue = foto real.** A Fig. 01 do hero, a cozinha da seção Detalhes e os depoimentos são apresentados como trabalho da loja. O ideal é que sejam fotos reais. Imagem de IA serve para atmosfera, texturas, Reels e campanhas.
2. Nada de rosto reconhecível, logo de outra marca ou texto dentro da imagem.
3. Aprovação da ArquiDecor antes de publicar (política SOVIS).
4. Gere primeiro o item **H1** e use-o como **referência de estilo** nos demais (no Flow: Ingredients; no Seedance: imagem de referência).

## Bloco de estilo (cole no fim de todo prompt de imagem)
```
Architectural interior photography for a Brazilian custom-joinery studio.
Soft daylight, clean verticals, two-point perspective corrected, true-to-life colors.
Materials: natural freijó and walnut veneer, matte lacquer (off-white, graphite, olive),
white stone, brushed metal, integrated 3000K LED strips.
Calm, precise, uncluttered, high-end but livable. Subtle film grain.
No people, no text, no logos, no watermark, no oversaturation, no CGI look, no fisheye.
```

## Fotos do site (troca 1 a 1 pelas imagens provisórias)

Para trocar, salve em `img/` e substitua a URL da Unsplash no `index.html` pelo caminho local (ex.: `img/h1.jpg`).

| ID | Onde no site | Formato | Prompt (+ bloco de estilo) |
|---|---|---|---|
| H1 | Hero, Fig. 01 (foto que aparece depois do desenho) | 2:3 vertical | `Frontal view of a custom home office wall: 3x4 grid of open niches in freijó wood with warm LED strip at the top of each niche, off-white matte lacquer frame, a floating walnut desk 40 mm thick in front, white leather chair, monitor on the right. Camera centered, straight-on, so the wall reads like an elevation drawing.` |
| A1 | Ambientes · Cozinhas | 4:5 | `Custom kitchen with floor-to-ceiling light oak cabinets, white stone island with integrated sink, black slim handles, tall oven tower, open freijó shelf with LED.` |
| A2 | Ambientes · Closets | 4:5 | `Walk-in closet with open hanging rails, shoe shelves and drawer island, graphite lacquer and walnut, LED lines inside every shelf.` |
| A3 | Ambientes · Dormitórios | 4:5 | `Bedroom wall-to-wall wardrobe in off-white lacquer with slim walnut profiles, upholstered headboard panel, floating bedside niches.` |
| A4 | Ambientes · Salas | 4:5 | `Living room with fluted walnut TV panel, floating sideboard, open niches with books and ceramics, linen sofa partially in frame.` |
| A5 | Ambientes · Banheiros | 4:5 | `Bathroom with floating vanity in olive matte lacquer, white stone top, recessed backlit mirror cabinet, niche in the shower wall.` |
| A6 | Ambientes · Home office | 4:5 | `Compact home office in a bedroom corner: wall-to-wall oak desk, upper shelves, hidden cable tray, task lamp.` |
| D1 | Detalhes (foto com os pontos 1 a 4) | 3:2 | `Wide shot of a kitchen: tall oven tower on the left, long white stone island in the center with three stools, drawers with black handles on the island front, open wooden shelf above the backsplash on the right.` (os pontos foram posicionados para essa composição) |
| M1–M8 | Mostruário | 3:4 macro | `Macro close-up of [walnut veneer / rustic oak / light freijó / graphite matte lacquer / off-white matte lacquer / olive matte lacquer / white stone / light microcement], raking side light, tactile texture, fills the frame.` |
| L1 | Loja · Sofás | 4:3 | `Curved modular sofa in off-white bouclé with two linen cushions and a walnut side table, against a limewashed wall.` |
| L2 | Loja · Quadros | 3:4 | `Large abstract textured canvas in earth tones above a walnut sideboard with ceramics.` |
| L3 | Loja · Tapetes | 4:5 | `Top-down view of a hand-tufted wool rug in sand and olive tones on oak floor.` |
| L4 | Loja · Mesa posta | 16:10 | `Dining table set with ceramic plates, linen napkins and a sculptural pendant lamp above, soft afternoon light.` |
| OG | Compartilhamento | 1200×630 | Recorte da H1 com o desenho técnico por cima. Monte no Canva ou no Figma, sem texto gerado por IA. |

## Vídeos

Dica: no **Flow**, use **Frames to Video** ou **First and last frame**. No **Seedance**, use image to video. Movimento lento fica mais premium e com menos defeitos. Faça clipes de 5 a 8 s e junte no CapCut ou no Edits.

### V1: "Do traço ao real" (Reel principal, conversa com o hero do site)
- 9:16, 8 s.
- **Primeiro quadro:** um print do desenho técnico do hero (abra o site, deixe no "Projeto" e faça o print do painel) ou um desenho em linha da mesma parede.
- **Último quadro:** a foto H1.
```
Black technical line drawing of a joinery wall on light gray paper slowly transforms into the
real photographed room: lines turn into wood, lacquer and light, LED strips switch on one by one,
camera slowly pushes in. Precise, calm, architectural. 9:16 vertical.
```
Texto no vídeo: "Você aprova o desenho." → "A gente entrega isto."

### V2: "Cota por cota" (série de detalhes)
```
Extreme close-up of a soft-close drawer in light oak opening slowly, revealing walnut dividers,
red dimension line graphics animate on top measuring the drawer width, macro, 9:16, 6 seconds.
```
As cotas vermelhas ficam melhores se você as animar no CapCut por cima, na fonte IBM Plex Mono e na cor #C4532D do site.

### V3: "Cronograma de 8 semanas" (time-lapse)
Use fotos reais da obra se houver: medição, render, fábrica e montagem. Sem fotos reais:
```
Time-lapse style sequence: empty room with tape measure on the wall, then a 3D render on a laptop,
then wood panels on a CNC machine in a workshop, then installers' hands fitting a cabinet,
then the finished kitchen. Smooth match cuts, 9:16.
```
Mãos e pessoas ficam melhores filmadas de verdade. A IA ainda erra mãos.

### V4: "Mostruário" (carrossel animado)
```
Overhead shot of wood, lacquer and stone sample cards with punched holes being placed one by one
on a light gray drafting table, soft shadows, stop-motion feel, 9:16.
```

### V5: mockup do site (no estilo do pin do Pinterest)
Grave a tela do site no celular e no notebook. Depois gere a cena:
```
A laptop on a white stone desk in a calm custom-built home office, slow orbit camera around it,
screen showing a light gray architectural website, afternoon light, 9:16.
```
Depois troque a tela do notebook pela gravação real no editor (máscara + rastreamento). A IA não reproduz o site fielmente.

### Configurações
| Ferramenta | Modelo | Qualidade | Duração |
|---|---|---|---|
| Google Flow | Veo (versão mais recente do seu plano) | Fast para testar, Quality para o final | 8 s |
| Seedance | Pro, se disponível | 1080p | 5 a 10 s |

Gere de 3 a 4 variações por prompt e mude uma coisa por vez: luz, movimento ou material.
