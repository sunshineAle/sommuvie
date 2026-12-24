<p align="center">
  <img src="docs/imagens/capa.gif" alt="Sommuvie Filmes e Séries: filmes e séries do seu Jellyfin, na TV" width="100%">
</p>

<p align="center">
  <a href="https://github.com/sunshineAle/sommuvie/releases/latest"><b>⬇ Baixar a versão mais nova</b></a>
  &nbsp;·&nbsp;
  <a href="#instalar-na-samsung-tizen">Instalar na Samsung</a>
  &nbsp;·&nbsp;
  <a href="#instalar-no-android-tv">Instalar no Android TV</a>
  &nbsp;·&nbsp;
  <a href="#manter-atualizado">Manter atualizado</a>
  &nbsp;·&nbsp;
  <a href="USAGE.md">Uso e licença</a>
  &nbsp;·&nbsp;
  <a href="README.md">Início</a>
</p>

O **Sommuvie Filmes e Séries** é um aplicativo para TV que mostra os filmes e as séries do seu servidor **Jellyfin**, com navegação pensada para o controle remoto. Funciona na **Samsung (Tizen)** e no **Android TV**.

> **Procura música?** A música tem um app próprio, o **Sommuvie Música**. Veja a [página do Sommuvie Música](MUSICA.md). · [Voltar ao início](README.md)

> **Em desenvolvimento.** As versões publicadas ficam em [Versões e downloads](https://github.com/sunshineAle/sommuvie/releases). O Sommuvie é independente e **não é afiliado nem endossado pelo Jellyfin**.

## Como ele é

<table>
  <tr>
    <td width="50%"><img src="docs/imagens/inicio.gif" alt="Página inicial com banner e Continuar assistindo" width="100%"><br><b>Início</b>: destaques em tela cheia e “Continuar assistindo”.</td>
    <td width="50%"><img src="docs/imagens/filmes.gif" alt="Grade de filmes com foco andando pelo controle" width="100%"><br><b>Filmes</b>: grade com filtros por gênero, tudo no direcional.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/imagens/series.gif" alt="Página de uma série com temporadas e episódios" width="100%"><br><b>Séries</b>: temporadas, episódios e de onde você parou.</td>
    <td width="50%"><img src="docs/imagens/busca.gif" alt="Busca com teclado na tela e resultados" width="100%"><br><b>Busca</b>: teclado na tela, filtros prontos e resultados enquanto você digita.</td>
  </tr>
</table>

<sub>Imagens ilustrativas, com capas e nomes fictícios. No aparelho, o Sommuvie mostra as capas e os dados do seu próprio servidor.</sub>

## O que você precisa

- Um **servidor Jellyfin** funcionando na sua rede, com um usuário que você tem permissão para usar.
- Uma **TV Samsung com Tizen** (testado no Tizen 6.5) ou um aparelho **Android TV** (testado no Android 9).
- Arquivos de mídia em formatos que a TV toca direto. O Sommuvie não converte vídeo; quem decide isso é o servidor.

## Baixar

Na página da [versão mais nova](https://github.com/sunshineAle/sommuvie/releases/latest), em **Assets** (anexos), escolha o arquivo do seu aparelho:

| Aparelho | Arquivo | Observação |
|---|---|---|
| Android TV | `Sommuvie-Android-TV-<versão>.apk` | Instala direto. |
| Samsung (Tizen) | `Sommuvie-Samsung-Tizen-<versão>-sem-assinatura.wgt` | Precisa ser assinado com o seu certificado da Samsung (passo a passo abaixo). |
| Código-fonte | `Sommuvie-codigo-fonte-<versão>.zip` | Código correspondente à versão, sob a GPL-3.0. |

Os arquivos `latest.json` e `sommuvie-ui-<versão>.json` são usados pelo botão de atualização do app. Você não precisa baixá-los.

## Instalar na Samsung (Tizen)

A Samsung só aceita apps fora da loja quando estão **assinados** (marcados digitalmente) com um certificado ligado à sua TV. Por isso o arquivo vem “sem assinatura”: cada pessoa assina com o próprio certificado. Você faz isso uma vez; as atualizações seguintes chegam pelo próprio app.

**1. Ligue o modo desenvolvedor na TV**

1. Abra **Apps** na TV.
2. No controle, digite **1 2 3 4 5**. Aparece a janela do modo desenvolvedor.
3. Ligue **Developer mode** (modo desenvolvedor) e informe o **IP do computador** que vai instalar o app.
4. Desligue e ligue a TV de novo.
5. Anote o IP da TV (Configurações › Geral › Rede › Status da rede › Configurações de IP).

**2. Prepare o computador**

1. Instale o [Tizen Studio](https://developer.samsung.com/smarttv/develop/getting-started/setting-up-sdk/installing-tv-sdk.html) (a ferramenta oficial da Samsung).
2. No **Package Manager** (gerenciador de pacotes), aba *Extension SDK*, instale **Samsung Certificate Extension** e as ferramentas de **TV**.

**3. Conecte a TV**

No terminal do Tizen Studio (pasta `tizen-studio/tools`):

```
sdb connect <IP-da-TV>
sdb devices
```

A TV deve aparecer na lista. É dela que o certificado vai ler o **DUID** (o número de identificação da TV).

**4. Crie o seu certificado**

1. Abra o **Certificate Manager** (gerenciador de certificados) e clique em **+**.
2. Escolha **Samsung** › **TV** e dê um nome ao perfil (por exemplo, `sommuvie`).
3. Crie o certificado de **autor** e entre com a sua conta Samsung.
4. Crie o certificado de **distribuidor**, nível **Public**. Confira se o DUID da sua TV aparece na lista.

**5. Assine e instale**

```
tizen package -t wgt -s sommuvie -- Sommuvie-Samsung-Tizen-<versão>-sem-assinatura.wgt
tizen install -n Sommuvie-Samsung-Tizen-<versão>-sem-assinatura.wgt -t <nome-da-TV-no-sdb-devices>
```

O Sommuvie aparece em **Apps**. Na primeira vez, informe o endereço do seu Jellyfin e entre no seu perfil.

> **Dica:** guarde o perfil do certificado. Se um dia for preciso reinstalar (veja abaixo), basta repetir o passo 5.

## Instalar no Android TV

1. Copie o `.apk` para um pendrive, ou baixe direto na TV com um app de download de arquivos.
2. Na TV, permita instalar apps de **fontes desconhecidas** para o app que vai abrir o arquivo (Configurações › Privacidade/Segurança).
3. Abra o `.apk` e confirme a instalação.

Quem usa o computador pode instalar com `adb install Sommuvie-Android-TV-<versão>.apk`.

## Manter atualizado

O Sommuvie tem duas partes:

- a **interface** (telas, menus, correções), que muda quase sempre;
- a **base do aparelho** (a parte instalada pelo `.apk` ou `.wgt`), que muda pouco.

Quando sai uma versão nova da interface, **não é preciso baixar nada**. Abra **Sobre o aplicativo › Buscar atualização**. O app consulta esta página, baixa só a interface nova, confere a assinatura do pacote e pede para reabrir. Login, perfil e preferências continuam como estavam. O app também procura sozinho, de tempos em tempos.

Às vezes uma versão precisa de uma base nova (por exemplo, um recurso do aparelho que a interface sozinha não resolve). A partir da versão 0.10.2, ao tocar em **Buscar atualização**, o app avisa na hora:

> **Versão X disponível.** Esta versão precisa ser instalada de novo pelo arquivo (`.apk` ou `.wgt`). Baixe em github.com/sunshineAle/sommuvie/releases.

Aí basta baixar o arquivo da versão e repetir a instalação do seu aparelho. Na Samsung, é só o passo 5, com o mesmo certificado. As notas de cada versão também dizem quando a reinstalação é necessária.

## Licença e uso

O código está sob a **GPL-3.0**. Leia as [instruções de uso e do código](USAGE.md) e o [texto integral da licença](COPYING). As condições adicionais de contribuição e a política de marca continuam em revisão.

Jellyfin é uma marca de seus respectivos titulares. Os direitos sobre filmes, séries, músicas e capas continuam com seus donos.
