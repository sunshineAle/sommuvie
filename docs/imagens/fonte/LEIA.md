# Fonte das imagens da página

As animações de `docs/imagens` são cenas fictícias (montanhas e nomes inventados) no visual do Sommuvie. Não usam capas reais de filmes, séries ou músicas.

Para gerar de novo: `node gravar.cjs capa inicio filmes series busca (familia e capamusica são fotos: veja SC.familia e SC.capamusica)` (precisa do Playwright), depois converter cada vídeo `vid/<cena>/*.webm` em GIF com o ffmpeg:

```
ffmpeg -ss 1 -i vid/inicio/<arquivo>.webm -vf "fps=12,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle" inicio.gif
```

## Página inicial

- `hero.gif`: cena `hero` (gravada com `gravar.cjs hero`, cortada no meio com `crop=iw:ih*0.6:0:ih*0.2`).
- `cartao-filmes.png`, `cartao-musica.png` e os botões em `botoes/`: gerados por `foto.cjs` (cenas `cartao` e `botao`).
