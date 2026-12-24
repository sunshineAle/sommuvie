<p align="center">
  <img src="docs/imagens/hero.gif" alt="Sommuvie: filmes, séries e música do seu Jellyfin, na TV" width="100%">
</p>

<h3 align="center">A sua biblioteca do Jellyfin, com cara de streaming, no controle remoto.</h3>

<p align="center">
O <b>Sommuvie</b> é uma família de aplicativos para TV que mostra o conteúdo do seu próprio servidor <a href="https://jellyfin.org">Jellyfin</a>.<br>
Nada de assinatura, nada de nuvem: os filmes, as séries e as músicas continuam na sua casa.
</p>

<br>

## A família Sommuvie

São dois apps, cada um com uma função. Os dois podem ficar instalados juntos na mesma TV e leem o mesmo servidor Jellyfin.

<br>

<a href="FILMES-E-SERIES.md"><img src="docs/imagens/cartao-filmes.png" alt="Sommuvie Filmes e Séries" width="100%"></a>

### Sommuvie Filmes e Séries

O app principal. Abre num destaque com a capa do título, segue com **Continuar assistindo**, novidades e fileiras por gênero, e leva a página de cada série direto às temporadas e episódios. A busca tem teclado próprio, feito para o controle.

- **Início:** destaque grande, Continuar assistindo, próximo episódio e fileiras por gênero e por coleção.
- **Séries:** temporadas em pílulas, episódios com resumo e o ponto onde você parou.
- **Busca:** teclado na tela, resultados enquanto digita e atalhos por gênero e estúdio.
- **Idioma e legendas:** troca de áudio e legenda durante o vídeo (legendas de texto: SRT, ASS e VTT).
- **Perfis:** cada pessoa da casa entra no próprio perfil do Jellyfin, com temas de cor e ícones próprios.

<p>
  <a href="FILMES-E-SERIES.md"><img src="docs/imagens/botoes/btn-filmes-conhecer.png" alt="Conhecer o Filmes e Séries" height="44"></a>
  &nbsp;
  <a href="https://github.com/sunshineAle/sommuvie/releases/latest"><img src="docs/imagens/botoes/btn-filmes-baixar.png" alt="Baixar a versão mais nova" height="44"></a>
</p>

<br>

<a href="MUSICA.md"><img src="docs/imagens/cartao-musica.png" alt="Sommuvie Música" width="100%"></a>

### Sommuvie Música

O app só de música e clipes, com abertura e cores próprias. Toda capa abre uma página de detalhes antes de tocar, para você escolher com calma.

- **Biblioteca:** álbuns, artistas e playlists em grade, com página própria para cada um.
- **Para você:** listas montadas automaticamente a partir da sua biblioteca e do que você ouve.
- **Letras:** letra sincronizada linha a linha, quando o servidor tem o arquivo `.lrc`.
- **Clipes:** o clipe toca junto com a música quando ele está na sua biblioteca.
- **Tela cheia:** a seta para cima mostra a música atual em tela cheia, com as fotos do artista.

<p>
  <a href="MUSICA.md"><img src="docs/imagens/botoes/btn-musica-conhecer.png" alt="Conhecer o Música" height="44"></a>
  &nbsp;
  <img src="docs/imagens/botoes/btn-musica-breve.png" alt="Download em breve" height="44">
</p>

<sub>O Sommuvie Música ainda não tem versão publicada. Quando sair, os arquivos aparecem nas versões com “Música” no nome.</sub>

<br><br>

## Como funciona

**Duas partes em cada app.** Cada app tem uma *casca*, a parte nativa que você instala uma vez pelo arquivo `.apk` (Android) ou `.wgt` (Samsung), e uma *interface*, as telas que você vê. A interface é atualizada pela rede, sem reinstalar.

**Atualização assinada.** Em **Sobre o aplicativo › Buscar atualização**, o app consulta as versões deste repositório, baixa só a interface nova e confere a assinatura digital do pacote antes de usar. Se a assinatura não bate, a atualização é recusada. Quando uma versão precisa de casca nova, o app avisa que é preciso instalar de novo pelo arquivo.

**Direto no seu servidor.** O app conversa só com o seu Jellyfin, pela rede da sua casa. Login, perfil e preferências ficam no próprio aparelho. Não há servidor do Sommuvie no meio.

**Feito para TV.** Tudo funciona com as setas, o OK e o Voltar do controle. A seleção acende só a metade de cima do cartão e se afasta da arte, para nunca se confundir com as cores da capa.

<br>

## O que você precisa

- **Servidor:** Jellyfin funcionando na sua rede, com um usuário seu.
- **Samsung:** TV com Tizen (testado no Tizen 6.5) e um certificado de desenvolvedor gratuito da Samsung, para assinar o app uma vez.
- **Android TV:** aparelho com Android TV ou Google TV (testado no Android 9), com instalação de apps de fontes externas liberada.

<p>
  <a href="FILMES-E-SERIES.md#instalar-na-samsung-tizen"><img src="docs/imagens/botoes/btn-samsung.png" alt="Instalar na Samsung" height="40"></a>
  &nbsp;
  <a href="FILMES-E-SERIES.md#instalar-no-android-tv"><img src="docs/imagens/botoes/btn-android.png" alt="Instalar no Android TV" height="40"></a>
  &nbsp;
  <a href="FILMES-E-SERIES.md#manter-atualizado"><img src="docs/imagens/botoes/btn-atualizar.png" alt="Manter atualizado" height="40"></a>
  &nbsp;
  <a href="https://github.com/sunshineAle/sommuvie/releases"><img src="docs/imagens/botoes/btn-versoes.png" alt="Todas as versões" height="40"></a>
</p>

<br>

---

<sub>Código aberto sob a licença GPL-3.0. Veja [Uso e licença](USAGE.md). O Sommuvie é independente e não é afiliado nem endossado pelo Jellyfin. Jellyfin é marca de seus respectivos titulares. Os direitos sobre filmes, séries, músicas e capas continuam com seus donos. As imagens desta página usam capas e nomes inventados.</sub>
