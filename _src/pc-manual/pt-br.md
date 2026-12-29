t: ProSight para Windows: manual do usuário
d: Como instalar o ProSight no PC, adicionar câmeras RTSP e ONVIF, gravar, encontrar eventos, criar regras de segurança e contagem de pessoas, e ver pelo celular em casa.
h1: ProSight para Windows: manual do usuário
lede: Da instalação à contagem de pessoas, passo a passo. Para a versão 0.7.1 (beta).
toc: Conteúdo
plus: Plus
intro: O programa está em 14 idiomas, também em português do Brasil; o idioma é escolhido em **Settings**. Botões e configurações aparecem aqui em negrito, com o nome que têm no programa. As imagens mostram a versão em inglês. O que está marcado com {P} precisa do Pro.
back: Sobre o ProSight para Windows

## install | Instalar e começar
1. Baixe o instalador na página [ProSight para Windows](../) e abra-o. O Windows alerta sobre um fornecedor desconhecido, porque a versão beta ainda não é assinada. A página explica o que fazer e quando é melhor esperar.
2. Siga o instalador. Não é preciso ser administrador; ele instala só para o seu usuário do Windows.
3. O ProSight abre em uma janela própria, com um ícone ao lado do relógio.
- Fechar a janela não interrompe a gravação. Para encerrá-la, clique com o botão direito no ícone e escolha **Quit and stop recording**.
- Para gravar depois de cada reinicialização, abra **Settings** e marque **Start with Windows and record in the background**. Começa assim que você entra no Windows.
- Um PC suspenso não grava nada. Nas opções de energia do Windows, defina a suspensão como “Nunca” quando ligado na tomada. A tela pode apagar.

## add | Adicionar uma câmera
Tenha em mãos o usuário e a senha da câmera. Em muitas, é preciso antes ativar RTSP ou ONVIF no app do fabricante ou na página da própria câmera. Os [guias de câmeras](https://guides.dimitec.ca/) mostram como, marca por marca.
1. Na página **Live**, escolha **Add camera** e depois **Scan network**.
2. Escolha sua câmera na lista, digite o usuário e a senha e escolha **Fetch streams**.
3. Pegue a maior imagem com **use as main** e uma pequena com **use as sub**. A pequena serve para detectar movimento e poupa muito trabalho ao PC.
4. Dê um nome à câmera, escolha como gravar e termine com **Add camera**.
![add] Adicionar uma câmera pelo endereço.
Não está na lista? Digite o endereço ao lado de **Camera not listed?** e escolha **Connect by IP**. Sem ONVIF, abra **Enter RTSP URL**: com o endereço da câmera, **Find stream URL** testa os endereços mais comuns para você. **Test connection** mostra se funciona.

## live | Ver ao vivo
- Passe o mouse sobre uma imagem para ver os botões: som, **High quality** ou **Low quality**, **Save picture**, **Last 5 min** e **Full screen**.
- Amplie a imagem com + e −.
- **Layout** escolhe grades fixas ou uma câmera grande com as outras ao lado. **Move on** passa sozinho para as próximas câmeras. {P}
- Câmeras que se movem têm o botão **Move**: segure uma seta para girar, e + e − para o zoom. A câmera para quando você solta. As posições salvas ficam na própria câmera.

## record | Escolher o que é gravado
Abra **Settings** ao lado do nome da câmera.
- **Record events** guarda o que se move, com os segundos antes e depois. Câmeras novas começam assim.
- **Record all the time** guarda cada minuto e ocupa muito mais espaço.
- **Record on a schedule** grava só nos horários que você definir. {P}
- **Do not record** mostra apenas o vídeo ao vivo.
Ao gravar eventos, **Any movement** é a escolha segura. **Only when people or vehicles are seen** economiza espaço, mas a detecção deixa passar algumas coisas, e o que não foi gravado não pode mais ser encontrado.
Movimento demais ou de menos? Mude **Sensitivity to movement**. Os segundos guardados antes e depois ficam em **Settings**, **Movement**.

## space | Espaço no disco
Em **Settings**, **Where recordings go**, você escolhe a pasta, quanto espaço as gravações podem usar e quanto fica sempre livre. Depois de uns dez minutos de gravação, o ProSight mostra quantos dias cabem.
- Quando o espaço acaba, as gravações mais antigas são apagadas. Em vez disso, você pode escolher **Stop recording**.
- Sem assinatura, as gravações ficam guardadas por 3 dias. Com ela, você escolhe por quanto tempo e pode usar vários discos e limites por câmera. {P}
- Se uma mudança fosse apagar gravações, o ProSight diz antes quantas e espera a sua resposta.
- As gravações são arquivos MP4 comuns, de início na pasta Videos\ProSight. Elas não são criptografadas: use o BitLocker se o PC puder ser roubado.

## playback | Encontrar e salvar uma gravação
1. Abra **Playback** e escolha o dia e a câmera. Com a assinatura, até 4 câmeras são reproduzidas juntas. {P}
2. Clique na linha do tempo para ir a um momento. Use a roda do mouse para ampliá-la. As cores mostram movimento, pessoas, veículos e animais.
3. Arraste sobre a linha do tempo para selecionar um trecho, ou use **Set start** e **Set end**.
- **Protect** evita que as gravações selecionadas sejam apagadas para abrir espaço.
- **Export clip** salva exatamente o trecho escolhido em um arquivo MP4. {P}
- **Download this file** salva o arquivo inteiro, e **Save picture** uma imagem.
- **Delete** apaga arquivos inteiros, ou seja, um pouco mais do que a seleção. O ProSight pergunta antes.
![playback] Reprodução com a linha do tempo.

## events | Eventos e problemas
**Events** lista o que se moveu, com uma imagem. Procure por câmera, tipo, regra, dia e horário, e clique em um evento para reproduzi-lo.
Em **Problems**, você vê por 90 dias quando uma câmera ficou fora do ar, coberta, virada ou desfocada, quando um disco encheu e quando o ProSight não estava em funcionamento. Você também recebe um aviso quando um problema começa.
Os avisos de movimento são ativados em **Settings**, **Movement**. {P}

## detect | Pessoas, veículos e animais
Seu PC procura por eles quando algo se move. Nos ajustes da câmera você escolhe o que procurar e **How sure it has to be**: um número maior significa menos erros, mas também mais coisas que passam despercebidas.
- Em **Settings**, **People, vehicles and animals**, você define quanto do processador pode ser usado. A gravação sempre vem primeiro.
- **More accurate** deixa passar menos coisas pequenas ou distantes e dá cerca de quatro vezes mais trabalho. O ProSight mede antes o que o seu PC consegue fazer. {P}
- **Use the graphics chip** alivia o processador. Isso não permite mais câmeras. {P}
- **Also note what the camera notices itself** acrescenta os alertas da própria câmera, se ela os oferece por ONVIF.
A detecção erra, principalmente à noite, na chuva e em multidões.

## rules | Regras de segurança {P}
As regras são desenhadas sobre a imagem, nos ajustes da câmera, em **Security rules**.
1. Escolha um tipo ao lado de **Draw:**.
2. Clique nos cantos da área no chão, ou nas duas pontas de uma linha, e depois em **Done**.
3. Dê um nome e escolha para quem e quando ela vale. Termine com **Save**.
- **Zone**: alguém entra, sai ou está dentro.
- **Line**: alguém a cruza, em um sentido ou nos dois.
- **Staying too long**: alguém fica na área por mais segundos do que você definiu.
- **No parking zone**: um veículo fica ali por mais minutos do que você definiu.
- **Too many people**: mais pessoas ao mesmo tempo do que você permite.
![rules] Duas zonas em uma rua, uma delas com dias e horários.
O que conta é onde estão os pés ou as rodas, então desenhe as áreas no chão. As regras informam o que uma câmera viu. Elas não são um sistema de alarme e não sabem o que é permitido.

## count | Contar pessoas {P}
1. Nos ajustes da câmera, em **Security rules**, escolha **Counting line** e desenhe-a atravessando toda a entrada.
2. Confira qual lado é “dentro”. **Swap in and out** inverte.
3. Dê o mesmo nome de lugar às linhas de várias portas, e elas serão somadas.
4. Os números estão na página **Counting**, por dia, semana e mês. **Save as CSV** os exporta.
![counting] A página de contagem. Os números são inventados.
- Instale a câmera no alto, ao lado ou acima da porta, inclinada para baixo, com espaço para ver as pessoas dos dois lados da linha.
- O número de pessoas dentro é uma estimativa e vai se desviando ao longo do dia. **Correct** faz o ajuste, e a contagem volta a 0 no horário que você escolher.
- As horas que não foram observadas por inteiro ficam marcadas. Só números são guardados, sem imagens.

## network | Ver pelo celular em casa {P}
1. Em **Settings**, **Viewing on the home network**, escolha **Add an admin, to begin with**. Depois adicione quem pode ver, cada um com nome e senha. Com **Look only** não é possível mudar nada.
2. Marque **Let other devices at home look**. Se o Windows perguntar sobre o firewall, permita o Node.js e o mediamtx só em redes privadas.
3. Digite o endereço mostrado ali no navegador do celular. Ele começa com https:// e termina em :47827.
4. Na primeira vez o navegador avisa, porque o certificado foi criado no seu PC. Compare a impressão digital com a do ProSight e continue só se forem iguais.
![phone] O vídeo ao vivo no navegador de um celular.
Isso só funciona na sua rede doméstica. Não abra uma porta no roteador para isso.

## copy | Uma segunda cópia {P}
Em **Settings**, **Second copy**, as gravações com eventos e as protegidas são copiadas para outro disco ou para uma pasta de rede, caso o PC seja roubado ou o disco dele falhe. Escolha a pasta, quanto espaço ela pode usar e o que é copiado.
Se a pasta de rede pedir senha, abra-a uma vez no Explorador do Windows e deixe o Windows lembrar. As cópias não são criptografadas e continuam lá quando você apaga o original.

## account | Conta e assinatura
Você não precisa de conta para ver e gravar. Se você assinou no ProSight para Android antes de 28 de dezembro de 2026, essa assinatura também funciona no PC: abra **Account** e entre com a mesma conta. Uma assinatura do Android feita a partir desse dia vale só para o celular. Você também pode comprar o Pro no programa, em **Account**: por ano, para o seu PC e o seu celular Android, ou com pagamento único, só para o seu PC. Você vê o preço na sua moeda, com os impostos, antes de pagar. Se no celular você entra com o Google, escolha **Sign in with Google**.
- O PC precisa se conectar à internet pelo menos a cada 14 dias para confirmar a assinatura.
- Quando ela termina, tudo o que foi gravado continua lá e pode ser reproduzido e baixado.

## update | Atualizar e desinstalar
- Não há atualização automática. Instale a nova versão por cima da antiga: o ProSight conclui antes as gravações, e câmeras, ajustes e gravações continuam.
- Remova-o no Windows em Configurações, Aplicativos. Gravações e ajustes ficam no disco; apague-os você mesmo se não quiser mais. Os ajustes ficam em %LOCALAPPDATA%\EagleVision ProSight.

## help | Quando algo não funciona
### A busca não encontra a minha câmera
Ative ONVIF na câmera e confira se o PC e a câmera estão na mesma rede. Redes de convidados isolam os aparelhos. Caso contrário, use **Connect by IP** ou **Enter RTSP URL**.
### A câmera recusa a senha
São o usuário e a senha da própria câmera, muitas vezes diferentes dos do app do fabricante. Algumas câmeras se bloqueiam por um tempo depois de várias tentativas erradas: espere alguns minutos.
### O vídeo ao vivo trava ou fica preto
Escolha **Low quality** para essa câmera. Se ela envia H.265, mude o fluxo pequeno dela para H.264.
### Há eventos demais
Diminua **Sensitivity to movement**, procure só pessoas e veículos, ou desenhe uma zona.
### As pessoas não são reconhecidas
Confira se **Look for them when something moves** está marcado. Se **Settings** disser que falta o componente Visual C++, instale-o pelo endereço da Microsoft indicado ali e abra o ProSight de novo.
### Faltam gravações
Veja em **Events**, **Problems**. Muitas vezes o PC estava suspenso ou a câmera estava fora de alcance.
### O celular não abre a página
O celular e o PC precisam estar na mesma rede, e o firewall precisa permitir o Node.js em redes privadas.
### A assinatura não é reconhecida
Entre no PC com a mesma conta do celular e escolha **Check again** em **Account**. Uma assinatura do Android feita a partir de 28 de dezembro de 2026 vale só para o celular.
### Ainda não funciona
Escreva para [support@dimitec.ca](mailto:support@dimitec.ca) com o modelo da câmera e o que você vê. O registro é %LOCALAPPDATA%\EagleVision ProSight\prosight.log. Ele pode conter nomes e endereços das suas câmeras, então revise antes de enviar.
