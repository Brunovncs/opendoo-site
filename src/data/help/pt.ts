import type { HelpTexts } from "./index";

export const pt: HelpTexts<"pt"> = {
  "ai-that-controls-your-pc": {
    title: "IA que mexe no PC: o que ela pode fazer no Windows",
    metaTitle: "IA que controla o PC no Windows 11: como funciona",
    description: "Como usar a IA que você já tem para cuidar do Windows 10 e 11: o que ela pode fazer, o que precisa da sua permissão e quanto custa.",
    answer:
      "Existe: o OpenDoo é um app gratuito e de código aberto para Windows 10 e 11 que usa a IA que você já tem (ChatGPT, Gemini, Claude e outras) para rodar ações prontas no seu PC. Cada ação diz quais ferramentas a IA pode usar, e nada muda no computador sem você confirmar.",
    steps: [
      "Baixe o OpenDoo no site e instale. O Windows pede permissão de administrador, porque o app é instalado para todos os usuários do PC.",
      "Na primeira abertura, escolha a IA: a que você já usa (ChatGPT, Gemini, Claude, GitHub Copilot, Cursor ou OpenCode), uma IA local que roda no seu PC (LM Studio ou Ollama), o OpenRouter ou uma chave de API.",
      "Se quiser ver algo antes de conectar uma IA, clique em Ver meu PC agora: o OpenDoo mostra memória, discos, programas que abrem com o Windows e desligamentos inesperados, sem IA.",
      "Em Início, escreva o que está acontecendo ou abra a Loja, escolha uma ação, clique em Adicionar e depois em Começar.",
      "Quando a IA quiser mudar algo, aparece um cartão ou um plano com o que vai acontecer. A mudança só acontece quando você clica em Permitir ou marca e confirma os itens do plano.",
    ],
    sections: [
      {
        heading: "Quanto custa",
        body: [
          "O OpenDoo é gratuito e tem licença MIT: o código está aberto no GitHub. Ele não cobra nada e não fica no meio entre você e a IA.",
          "A IA é a sua. Se você já assina ChatGPT, Claude ou outra, ela é usada com a sua conta. O Gemini tem plano grátis com conta Google. Uma IA local, como LM Studio ou Ollama, é gratuita e roda no seu PC, mas precisa de um computador com memória de sobra para responder bem.",
        ],
      },
      {
        heading: "O que a IA pode e não pode fazer",
        body: [
          "A IA não ganha acesso livre ao computador. Ela não assume o mouse e o teclado: trabalha só com as ferramentas que cada ação lista, como ler o histórico de erros do Windows, medir pastas ou analisar um link.",
          "Ler pode acontecer sozinho. Mudar, não: antes de qualquer mudança aparece um cartão ou um plano com o que vai acontecer, e é você quem confirma. Arquivos pessoais que saem vão para a Lixeira, de onde dá para restaurar, e mudanças no Windows podem ser desfeitas pela ação Desfazer uma mudança.",
          "Algumas ações usam ferramentas feitas fora da equipe do OpenDoo, que o OpenDoo ainda não revisou. A página da ação avisa quais são, e na primeira vez o app pergunta se você quer usá-las.",
        ],
      },
      {
        heading: "O que sai do seu computador",
        body: [
          "O que a IA lê para responder vai para o serviço de IA que você escolheu, como acontece quando você conversa com ela no navegador. Com uma IA local, isso fica no PC.",
          "As chaves de API ficam no Gerenciador de Credenciais do Windows. O app manda uma vez por dia um sinal de uso anônimo (versão, idioma, Windows e quantas ações rodaram ou falharam), sem o que você pediu, as respostas ou os seus arquivos. Dá para desligar em Configurações, na opção Enviar uso anônimo.",
        ],
      },
      {
        heading: "Quando não é a ferramenta certa",
        body: [
          "O OpenDoo é só para Windows 10 e 11. Ele não conserta peça com defeito: se o problema for físico, como um SSD falhando ou superaquecimento, ele ajuda a identificar, mas o conserto é com um técnico.",
        ],
      },
    ],
  },

  "slow-pc": {
    title: "PC lento: o que fazer para deixar o computador mais rápido",
    metaTitle: "PC lento, o que fazer? Como deixar o PC mais rápido",
    description: "Descubra o que deixa o Windows lento (programas que abrem sozinhos, disco cheio, pouca memória) e o que resolver primeiro, com ou sem IA.",
    answer:
      "Quase sempre o PC fica lento por três motivos: programas demais abrindo com o Windows, disco quase cheio ou pouca memória para o que você usa. Comece pelo Gerenciador de Tarefas (Ctrl + Shift + Esc) para ver o que pesa, desligue o que abre sozinho e libere espaço antes de pensar em formatar.",
    steps: [
      "No OpenDoo, abra a ação Analisar meu PC. Ela só olha: lê processador, memória, discos, programas que abrem com o Windows e o histórico de travamentos, e diz as três coisas mais importantes, sem termos técnicos.",
      "Para resolver, use a ação Por que meu PC está lento?. A IA aponta o que mais pesa, em ordem, e monta um plano.",
      "No plano, marque o que quer mudar. Você vê a prévia antes, e só o que você marcou é aplicado no botão Aplicar.",
      "Se algo piorar, a ação Desfazer uma mudança volta o que foi alterado.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        body: [
          "Abra o Gerenciador de Tarefas com Ctrl + Shift + Esc. Na aba Processos, clique na coluna Memória ou CPU para ver o que mais consome agora.",
          "Na aba Aplicativos de inicialização (no Windows 10, Inicializar), clique com o botão direito no que você não precisa logo ao ligar e escolha Desabilitar. Programa desabilitado ali continua instalado e abre normalmente quando você quiser.",
        ],
        list: [
          "Libere espaço: com o disco quase cheio, o Windows fica lento. Veja em Configurações, Sistema, Armazenamento.",
          "Reinicie de verdade de vez em quando: o Desligar com inicialização rápida não limpa tudo.",
          "Instale as atualizações do Windows e reinicie quando ele pedir.",
          "Rode uma verificação completa na Segurança do Windows se a lentidão apareceu do nada.",
        ],
      },
      {
        heading: "Quando a lentidão é do hardware",
        body: [
          "Se o computador tem HD mecânico (não SSD) ou 4 GB de memória, ajustes ajudam pouco. Trocar o HD por um SSD ou aumentar a memória costuma fazer mais diferença do que qualquer limpeza, e é serviço para um técnico se você não tiver experiência.",
          "Ventoinha alta o tempo todo e o PC esquentando podem ser poeira ou pasta térmica velha: também é caso de técnico.",
        ],
      },
      {
        heading: "O que a IA pode e não pode mexer",
        body: [
          "Na ação Analisar meu PC, a IA não muda nenhuma configuração e não apaga arquivos. Na ação Por que meu PC está lento?, ela pode desligar programas que abrem com o Windows e outras configurações pesadas, mas só o que você marcar e confirmar, com prévia. Essa ação usa o agenticdisk, uma ferramenta de fora da equipe do OpenDoo que o OpenDoo ainda não revisou; na primeira vez, o app pergunta se você quer usá-la.",
        ],
      },
    ],
  },

  "clean-pc": {
    title: "Como limpar o PC sem formatar e liberar espaço",
    metaTitle: "Como limpar o PC sem formatar: arquivos inúteis",
    description: "Limpe arquivos temporários, caches e instaladores esquecidos no Windows 10 e 11 sem formatar, vendo o que sai antes, com ou sem IA.",
    answer:
      "Dá para liberar bastante espaço sem formatar: apague os arquivos temporários e caches do Windows e tire os arquivos grandes e instaladores esquecidos nas suas pastas. O próprio Windows faz a primeira parte em Configurações, Sistema, Armazenamento, Arquivos temporários.",
    steps: [
      "No OpenDoo, abra a ação Faxina segura no disco. A IA acha caches, arquivos temporários e pastas que programas de programação recriam sozinhos, com o tamanho de cada item.",
      "Marque o que pode sair e clique em Liberar. Antes, você vê a prévia de tudo.",
      "Depois, abra a ação Liberar espaço nas minhas pastas. Ela mede Downloads, Documentos, Imagens, Vídeos, Músicas e a Área de Trabalho e mostra os maiores arquivos e os instaladores antigos.",
      "Marque o que não quer mais e clique em Mandar para a Lixeira. Se se arrepender, restaure pela Lixeira.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        list: [
          "Configurações, Sistema, Armazenamento, Arquivos temporários: marque o que quer apagar e clique em Remover arquivos.",
          "Ligue o Sensor de Armazenamento na mesma tela, para o Windows limpar temporários sozinho de tempos em tempos.",
          "Abra a Limpeza de Disco (digite limpeza de disco no Iniciar) e clique em Limpar arquivos do sistema para incluir restos de atualizações.",
          "Na pasta Downloads, ordene por tamanho e apague os instaladores (.exe e .msi) de programas que já estão instalados.",
          "Esvazie a Lixeira só quando tiver certeza: depois disso, os arquivos não voltam.",
        ],
        body: [],
      },
      {
        heading: "O que é seguro apagar",
        body: [
          "Caches e temporários são seguros: o Windows e os programas recriam quando precisam. Na Faxina segura no disco, eles são apagados de vez, sem passar pela Lixeira. Já os arquivos das suas pastas vão para a Lixeira na ação Liberar espaço nas minhas pastas, de onde dá para restaurar.",
          "Não apague pastas do Windows à mão, como System32 ou WinSxS, nem arquivos de programas instalados: isso pode impedir o Windows de ligar.",
        ],
      },
      {
        heading: "O que a IA pode e não pode mexer",
        body: [
          "Na faxina, a IA não toca nos seus documentos, fotos, músicas e vídeos e não esvazia a Lixeira nem limpa Downloads sem você escolher. Essa ação usa o agenticdisk, uma ferramenta de fora da equipe do OpenDoo que o OpenDoo ainda não revisou; na primeira vez, o app pergunta se você quer usá-la.",
          "Em Liberar espaço nas minhas pastas, ela vê o tamanho e a data dos arquivos, mas não abre o conteúdo deles, e não exclui nada de vez.",
        ],
      },
      {
        heading: "Quando limpar não resolve",
        body: [
          "Se o disco enche de novo em poucos dias, algum programa está gravando demais. E se o disco é pequeno (128 GB ou menos), um SSD maior ou um HD externo para fotos e vídeos resolve mais do que qualquer limpeza.",
        ],
      },
    ],
  },

  "duplicate-files": {
    title: "Como achar e apagar arquivos duplicados no PC",
    metaTitle: "Arquivos duplicados no PC: como achar e apagar",
    description: "Ache cópias repetidas de fotos, vídeos e documentos no Windows comparando o conteúdo, não só o nome, e mande para a Lixeira só o que você escolher.",
    answer:
      "O Windows não tem um localizador de duplicados próprio. O jeito confiável é comparar o conteúdo dos arquivos, não o nome, porque cópias costumam ter nomes diferentes, como foto (1).jpg. A ação Encontrar arquivos duplicados do OpenDoo faz essa comparação nas suas pastas e manda para a Lixeira só o que você marcar.",
    steps: [
      "No OpenDoo, abra a ação Encontrar arquivos duplicados.",
      "A IA compara os arquivos de Downloads, Área de Trabalho, Documentos, Imagens, Vídeos e Músicas, inclusive se essas pastas estiverem no OneDrive.",
      "Em cada grupo de cópias, o OpenDoo já sugere qual fica: a mais antiga que não está em Downloads nem na Área de Trabalho.",
      "Confira as cópias marcadas e clique em Mandar para a Lixeira. Para outra pasta, como um HD externo, peça na conversa dizendo o caminho completo, como D:\\Fotos.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        body: [
          "No Explorador de Arquivos, abra a pasta, mude a exibição para Detalhes e ordene por Tamanho. Arquivos com o mesmo tamanho e nomes parecidos, como relatorio.pdf e relatorio (1).pdf, são candidatos a cópia.",
          "Antes de apagar, abra os dois e confira que são iguais. Esse método funciona para poucas pastas, mas não acha cópias com nomes diferentes nem compara milhares de fotos.",
        ],
      },
      {
        heading: "De onde vêm tantas cópias",
        body: [
          "As cópias aparecem quando a mesma foto chega pelo WhatsApp e pelo backup do celular, quando um arquivo é baixado duas vezes (o Windows salva como arquivo (1)) ou quando uma pasta é copiada para outro lugar e a original fica. Fotos e vídeos são o que mais ocupa espaço, então é por eles que vale começar.",
        ],
      },
      {
        heading: "Cuidados antes de apagar",
        list: [
          "Fotos editadas não são duplicadas: um corte ou filtro muda o arquivo, e a comparação por conteúdo não junta as duas.",
          "Arquivos que estão só na nuvem do OneDrive não são baixados para comparar. O OpenDoo avisa quando isso acontece.",
          "Esvazie a Lixeira só depois de conferir que nada importante saiu.",
        ],
        body: [],
      },
      {
        heading: "O que a IA pode e não pode mexer",
        body: [
          "A IA compara os arquivos das pastas pessoais e move para a Lixeira as cópias que você aprovar. Ela nunca esvazia a Lixeira nem exclui arquivos de vez. A ferramenta que faz a comparação é do próprio OpenDoo.",
        ],
      },
    ],
  },

  "organize-files-with-ai": {
    title: "IA que organiza arquivos no PC: como arrumar pastas",
    metaTitle: "IA que organiza arquivos no PC: arrumar pastas",
    description: "Organize Documentos e Downloads no Windows com IA: separe contas, contratos e comprovantes, ou instaladores e mídias, vendo tudo antes de mover.",
    answer:
      "Uma IA pode ler o que está solto nas suas pastas e propor uma organização, mas quem decide é você. No OpenDoo, a ação Organizar meus documentos separa contas, contratos, comprovantes e documentos pessoais, e a ação Organizar meus Downloads separa os arquivos por tipo. Nada é apagado, e só é movido depois que você confirma.",
    steps: [
      "No OpenDoo, abra a ação Organizar meus documentos. A IA lê os documentos soltos na pasta Documentos, entende o que cada um é e mostra a organização proposta, com quantos arquivos vão para cada grupo.",
      "Se concordar, confirme. Ela cria as pastas e move os arquivos dentro de Documentos.",
      "Para a pasta Downloads, abra a ação Organizar meus Downloads. Ela agrupa os arquivos soltos por tipo: documentos, imagens, vídeos, músicas, compactados e instaladores.",
      "Marque os tipos que quer guardar e clique em Guardar nas pastas. Os instaladores vêm desmarcados. Se não gostar do resultado, use Desfazer.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        body: [
          "Crie poucas pastas com nomes claros, como Contas, Contratos, Comprovantes e Pessoal. Pastas demais viram outra bagunça.",
          "No Explorador de Arquivos, clique com o botão direito num espaço vazio, Agrupar por, Tipo: os arquivos parecidos ficam juntos e dá para selecionar e arrastar de uma vez. Em Downloads, faça isso uma vez por mês.",
        ],
      },
      {
        heading: "O que a IA pode e não pode mexer",
        body: [
          "Em Organizar meus documentos, a IA lê os documentos da pasta Documentos e cria pastas e move arquivos ali dentro, só com a sua confirmação. Ela não mexe em pastas fora de Documentos e não exclui arquivos.",
          "Em Organizar meus Downloads, ela vê os arquivos soltos e guarda em pastas dentro de Downloads os tipos que você marcar. Ela não apaga nem sobrescreve arquivos.",
          "As ferramentas dessas duas ações são do OpenDoo e do projeto oficial do Model Context Protocol.",
        ],
      },
      {
        heading: "O que você precisa saber antes",
        body: [
          "Para entender um documento, a IA lê o texto dele. Esse texto vai para o serviço de IA que você conectou, como aconteceria se você colasse o documento numa conversa. Se a pasta tiver documentos sensíveis, use uma IA local, que roda no PC, ou organize essa parte à mão.",
          "A IA não organiza fotos por rosto ou lugar e não renomeia arquivos. Para cópias repetidas, use a ação Encontrar arquivos duplicados antes de organizar.",
        ],
      },
    ],
  },

  "remove-bloatware": {
    title: "Como remover bloatware do Windows 11 com segurança",
    metaTitle: "Como remover bloatware do Windows 11 com segurança",
    description: "Tire testes grátis, jogos e anúncios que vieram com o PC no Windows 10 e 11, sabendo o que é cada item antes de remover.",
    answer:
      "Bloatware são os programas que vêm instalados sem você pedir: testes de antivírus, jogos, apps do fabricante e anúncios no menu Iniciar. Dá para tirar a maioria em Configurações, Aplicativos, Aplicativos instalados, e desligar os anúncios em Personalização. O cuidado é saber o que cada item faz antes de remover.",
    steps: [
      "No OpenDoo, abra a ação Tirar programas que vieram com o PC.",
      "A IA lista o que veio de fábrica, os apps que o Windows instala sozinho e os anúncios do menu Iniciar e da tela de bloqueio, e diz o que é cada item.",
      "Marque só o que você quer tirar. Você vê a prévia antes de qualquer mudança.",
      "Clique em Aplicar. Se algum item precisar de administrador, aparece o botão Executar como administrador, e o Windows pede a sua confirmação.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        list: [
          "Configurações, Aplicativos, Aplicativos instalados: clique nos três pontos ao lado do programa e em Desinstalar.",
          "Configurações, Personalização, Iniciar: desligue as recomendações e as sugestões de apps.",
          "Configurações, Personalização, Tela de bloqueio: desligue as curiosidades e dicas.",
          "Configurações, Privacidade e segurança, Geral: desligue o ID de anúncio.",
          "Antes de remover muita coisa, crie um ponto de restauração: digite criar um ponto de restauração no Iniciar e clique em Criar.",
        ],
        body: ["Se não souber o que um programa faz, pesquise o nome dele antes de desinstalar."],
      },
      {
        heading: "O que não tirar",
        body: [
          "Drivers e utilitários do fabricante que você usa, como os do touchpad, do áudio ou das teclas de função de notebooks, podem parecer inúteis e fazer falta depois. O mesmo vale para Microsoft Visual C++ e .NET: vários programas dependem deles.",
          "Na dúvida, deixe: um programa que não abre sozinho ocupa espaço, mas não deixa o PC mais lento. Algumas atualizações grandes do Windows podem reinstalar apps que você tirou. Basta remover de novo.",
        ],
      },
      {
        heading: "O que a IA pode e não pode mexer",
        body: [
          "A IA vê os programas instalados e as configurações de anúncios do Windows, e remove só o que você marcar e confirmar. Essa ação usa o agenticdisk, uma ferramenta de fora da equipe do OpenDoo que o OpenDoo ainda não revisou; na primeira vez, o app pergunta se você quer usá-la.",
        ],
      },
    ],
  },

  "blue-screen": {
    title: "Tela azul no Windows 11: como descobrir a causa e resolver",
    metaTitle: "Tela azul no Windows 11: como resolver de vez",
    description: "Descubra o que causa a tela azul e os travamentos no Windows 10 e 11 pelo histórico de erros, o que tentar primeiro e quando é defeito de peça.",
    answer:
      "A tela azul é o Windows parando para não estragar nada, e o código de erro dela diz por onde começar. Veja o histórico no Monitor de Confiabilidade, atualize o Windows e os drivers e desfaça o que mudou pouco antes das quedas. Se elas continuam depois disso, pode ser defeito de memória, disco ou superaquecimento.",
    steps: [
      "No OpenDoo, abra a ação Telas azuis e travamentos.",
      "A IA lê o histórico de telas azuis com o código de cada erro, os desligamentos inesperados, os erros de hardware que o Windows registra e os serviços que falham ao ligar.",
      "Ela explica o padrão das quedas (quando, quantas vezes, com qual código) e a causa mais provável.",
      "Se houver algo para você fazer, os passos aparecem na tela, com a pergunta Parou de cair? para seguir até resolver.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        list: [
          "Digite confiabilidade no Iniciar e abra Exibir histórico de confiabilidade. Cada X vermelho é uma falha; clique nele para ver os detalhes e o código.",
          "Anote o código da tela azul, como MEMORY_MANAGEMENT ou IRQL_NOT_LESS_OR_EQUAL, e pesquise com o modelo do seu PC.",
          "Instale as atualizações do Windows e baixe os drivers de vídeo e do chipset no site do fabricante.",
          "Se as quedas começaram depois de instalar um driver ou programa, desinstale ou volte o driver no Gerenciador de Dispositivos.",
          "Rode o Diagnóstico de Memória do Windows (digite mdsched no Iniciar) para testar a memória.",
        ],
        body: [],
      },
      {
        heading: "Quando é caso de técnico",
        body: [
          "Quedas com códigos sempre diferentes, erros de hardware no histórico ou o PC desligando sozinho quando esquenta costumam ser peça: memória, SSD, fonte ou refrigeração. Nesses casos, leve a um técnico e mostre o histórico.",
          "Não apague os arquivos de despejo de memória, que o Windows grava quando trava: eles ajudam o técnico a achar a causa.",
        ],
      },
      {
        heading: "O que a IA pode e não pode mexer",
        body: [
          "A IA lê o histórico de erros do Windows e a lista de drivers. Ela não mexe em drivers por conta própria. Essa ação usa o agenticdisk, uma ferramenta de fora da equipe do OpenDoo que o OpenDoo ainda não revisou; na primeira vez, o app pergunta se você quer usá-la. Para programas que fecham sozinhos com erro, use a ação Analisar meu PC.",
        ],
      },
    ],
  },

  "can-my-pc-run-it": {
    title: "Meu PC roda esse jogo? Como comparar com os requisitos",
    metaTitle: "Meu PC roda esse jogo? Compare com os requisitos",
    description: "Veja o processador, a memória e a placa de vídeo do seu PC e compare com os requisitos mínimos e recomendados de um jogo ou programa antes de comprar.",
    answer:
      "Para saber se o PC roda um jogo, compare quatro itens com os requisitos oficiais: processador, memória, placa de vídeo e espaço livre, além da versão do Windows. Você acha os seus no Gerenciador de Tarefas, aba Desempenho, e os do jogo na página oficial ou na loja, em Requisitos do sistema.",
    steps: [
      "No OpenDoo, abra a ação Meu PC aguenta este jogo ou programa? e diga o nome do jogo ou programa.",
      "A IA lê o processador, a memória, o espaço livre, a versão do Windows e as placas de vídeo deste computador.",
      "Ela pesquisa os requisitos mínimos e recomendados. Antes de abrir cada página, o OpenDoo mostra o endereço e pede a sua permissão.",
      "Você recebe a comparação item por item e o veredito: roda bem, roda no mínimo ou não roda, com o que mais limita e de qual página vieram os requisitos.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        list: [
          "Abra o Gerenciador de Tarefas (Ctrl + Shift + Esc), aba Desempenho: lá estão o processador, a memória e a GPU, que é a placa de vídeo.",
          "Em Configurações, Sistema, Sobre, veja a versão do Windows.",
          "No Explorador de Arquivos, em Este Computador, veja o espaço livre no disco.",
          "Abra a página do jogo na loja (Steam, Epic, Microsoft Store) e compare com Requisitos do sistema, mínimos e recomendados.",
        ],
        body: [
          "Se o PC tem duas placas de vídeo, uma integrada e uma dedicada, compare com a dedicada, que é a que roda jogos.",
        ],
      },
      {
        heading: "Os limites da comparação",
        body: [
          "Comparar processadores e placas de gerações diferentes é aproximado. A IA diz quando não tem certeza em vez de chutar, e não inventa números de desempenho. Rodar no mínimo costuma significar gráficos no baixo e resolução menor.",
          "Notebook no modo de economia de bateria rende menos: jogue na tomada.",
        ],
      },
      {
        heading: "O que a IA pode e não pode fazer",
        body: [
          "A IA vê o processador, a memória, os discos e a placa de vídeo, e pesquisa os requisitos na internet. Ela não instala nem baixa o jogo ou programa. A pesquisa usa o DuckDuckGo Search, uma ferramenta da comunidade que o OpenDoo ainda não revisou; na primeira vez, o app pergunta se você quer usá-la.",
        ],
      },
    ],
  },

  "slow-wifi": {
    title: "Wi-Fi lento no PC: como descobrir a causa e resolver",
    metaTitle: "Wi-Fi lento no PC? Como descobrir a causa",
    description: "Descubra se o Wi-Fi lento é sinal fraco, faixa errada, roteador ou operadora, e o que testar primeiro no Windows 10 e 11.",
    answer:
      "Wi-Fi lento tem três causas comuns: sinal fraco, a faixa de 2,4 GHz congestionada ou a internet da operadora entregando menos do que o contratado. Teste perto do roteador e, se der, com cabo: se pelo cabo também está lento, o problema é a operadora; se só o Wi-Fi está, é sinal ou roteador.",
    steps: [
      "No OpenDoo, abra a ação Descobrir por que o Wi-Fi está lento. Se souber, diga quantos megas você contrata.",
      "A IA lê o sinal do Wi-Fi, a faixa (2,4, 5 ou 6 GHz) e o canal, mede a resposta e a velocidade e compara com o que você contrata.",
      "Você recebe a causa mais provável e o que testar primeiro, com os passos na tela e a pergunta Resolveu?.",
      "Se a internet cai de vez ou nada abre, use a ação Diagnosticar minha internet, que confere o adaptador de rede, o roteador, o DNS e a velocidade.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        list: [
          "Reinicie o roteador: tire da tomada, espere 30 segundos e ligue de novo.",
          "Chegue mais perto do roteador e teste de novo. Paredes, espelhos e micro-ondas atrapalham o sinal.",
          "Se a sua rede tem um nome com 5G ou 5 GHz, conecte nela quando estiver perto do roteador: é mais rápida, mas alcança menos.",
          "Faça um teste de velocidade com o PC no cabo e outro no Wi-Fi, e compare com o plano que está na conta da internet.",
          "Veja se outro aparelho está baixando algo pesado ao mesmo tempo.",
        ],
        body: [],
      },
      {
        heading: "Quando é caso da operadora ou de técnico",
        body: [
          "Se pelo cabo a velocidade fica bem abaixo do contratado em vários horários, ligue para a operadora com os resultados dos testes. Se o roteador é antigo e não tem a faixa de 5 GHz, trocar o aparelho costuma resolver mais do que qualquer ajuste no PC.",
        ],
      },
      {
        heading: "O que a IA pode e não pode mexer",
        body: [
          "A IA vê o sinal, a faixa e o canal do Wi-Fi e mede a resposta e a velocidade da internet. Ela não muda configurações de rede nem do roteador. As ferramentas dessa ação são do próprio OpenDoo.",
          "Se você não disser quanto contrata, ela não chuta: diz onde achar esse número e compara só com a velocidade da ligação com o roteador.",
        ],
      },
    ],
  },

  "scam-message": {
    title: "Como saber se uma mensagem é golpe no WhatsApp ou de PIX",
    metaTitle: "Como saber se é golpe no WhatsApp ou golpe do PIX",
    description: "Os sinais de golpe numa mensagem de WhatsApp, SMS ou e-mail, como conferir sem clicar no link e o que fazer se você já caiu.",
    answer:
      "Desconfie de qualquer mensagem com pressa, pedido de PIX ou de código, ou de alguém dizendo que trocou de número. Não clique no link e não responda: confirme ligando para a pessoa ou a empresa por um número que você já tinha. Golpe bem feito parece verdadeiro, então a regra é conferir por outro caminho.",
    steps: [
      "No OpenDoo, abra a ação Verificar se uma mensagem é golpe e cole a mensagem inteira.",
      "A IA procura os sinais de golpe no texto: urgência, pedido de PIX ou de código, remetente genérico, erros de escrita.",
      "Ela analisa cada link sem entrar em contato com o site: o nome verdadeiro do site, letras trocadas que imitam um banco ou uma loja, encurtadores e a idade do domínio.",
      "Se a mensagem cita uma empresa, ela pesquisa se esse golpe já foi relatado. No fim, você recebe o nível de risco e o que fazer.",
    ],
    sections: [
      {
        heading: "Os sinais mais comuns",
        list: [
          "Pressa: sua conta será bloqueada hoje, última chance, pague agora.",
          "Pedido de PIX, de código que chegou por SMS ou de foto de documento.",
          "Mudei de número, salva esse: o golpe do falso parente.",
          "Link com letras trocadas ou palavras a mais, como banco-seguro-app.",
          "Oferta boa demais: emprego fácil, prêmio, produto muito barato.",
        ],
        body: [],
      },
      {
        heading: "Como conferir sem o OpenDoo",
        body: [
          "Ligue para a pessoa no número antigo ou fale com a empresa pelo app ou site oficial que você mesmo abre. Nunca passe o código de seis dígitos do WhatsApp: com ele, o golpista assume a sua conta. No WhatsApp, ative a confirmação em duas etapas em Configurações, Conta.",
        ],
      },
      {
        heading: "Se você já caiu",
        body: [
          "Se fez um PIX, ligue para o seu banco na hora e peça para acionar o MED, o mecanismo do Banco Central para devolver PIX de golpe: quanto antes, maior a chance. Registre um boletim de ocorrência, que dá para fazer pela internet em muitos estados. Se passou senha ou código, troque a senha e avise os seus contatos.",
        ],
      },
      {
        heading: "O que a IA pode e não pode fazer",
        body: [
          "A IA lê o texto que você colar, analisa os links sem tocar no site e pesquisa se o golpe já foi relatado. Ela não visita os links sem você aceitar: visitar avisa o dono do site, e num golpe isso pode confirmar que a mensagem chegou a uma pessoa de verdade. Ela nunca diz que algo é 100% seguro.",
          "A pesquisa usa o DuckDuckGo Search, uma ferramenta da comunidade que o OpenDoo ainda não revisou; na primeira vez, o app pergunta se você quer usá-la. O texto que você cola vai para a IA que você conectou.",
        ],
      },
    ],
  },

  "safe-link": {
    title: "Como saber se um link é seguro antes de clicar",
    metaTitle: "Como saber se um link é seguro antes de clicar",
    description: "Como ler um endereço para saber se o link é de confiança: o domínio verdadeiro, letras trocadas, encurtadores e sites criados há pouco tempo.",
    answer:
      "Olhe o nome do site que vem logo antes do primeiro / e confira se é exatamente o da empresa, sem letras trocadas nem palavras a mais. Encurtadores escondem o destino, e o cadeado só diz que a conexão é cifrada, não que o site é honesto. Na dúvida, digite você mesmo o endereço da empresa.",
    steps: [
      "No OpenDoo, abra a ação Conferir um link antes de clicar e cole o link.",
      "A IA analisa o endereço sem entrar em contato com o site.",
      "Ela explica qual é o site de verdade por trás do link, se o nome imita outro, se é um encurtador e se o domínio foi criado há pouco tempo.",
      "Você recebe o veredito: parece confiável, tem sinais de alerta ou tem cara de golpe. Se quiser saber para onde o link leva, ela só visita o site depois que você aceita.",
    ],
    sections: [
      {
        heading: "Como conferir sem o OpenDoo",
        list: [
          "Ache o domínio: em https://www.banco.com.br.pagamento-seguro.net/login, o site de verdade é pagamento-seguro.net, não o banco.",
          "Procure letras trocadas: rn no lugar de m, 1 no lugar de l, 0 no lugar de o.",
          "Desconfie de palavras a mais coladas no nome, como seguro, app, atualizar ou suporte.",
          "Encurtadores (bit.ly e parecidos) escondem o destino: não abra se não souber quem mandou.",
          "Sites com final .br mostram a data de criação no registro.br. Site de banco ou loja criado há poucos dias é sinal de golpe.",
        ],
        body: [],
      },
      {
        heading: "Por que não basta abrir para ver",
        body: [
          "Abrir o link já avisa o dono do site de que alguém clicou. Num golpe, isso confirma que o número ou e-mail é de uma pessoa de verdade. Por isso a ação analisa o endereço sem visitar e explica o risco antes de visitar.",
          "Nenhuma análise garante que um site é seguro. Um site honesto também pode ser invadido. Para banco e compras, prefira o app oficial.",
        ],
      },
      {
        heading: "O que a IA pode e não pode fazer",
        body: [
          "A IA analisa o endereço sem tocar no site e visita o site só se você aceitar. Ela nunca preenche nem envia nada no site. A ferramenta é do próprio OpenDoo.",
        ],
      },
    ],
  },

  "password-leaked": {
    title: "Como saber se a minha senha vazou",
    metaTitle: "Como saber se minha senha vazou (sem expor a senha)",
    description: "Confira se uma senha aparece em vazamentos conhecidos sem enviar a senha para ninguém, e o que trocar primeiro se ela aparecer.",
    answer:
      "Dá para conferir se uma senha aparece em vazamentos conhecidos na base do Have I Been Pwned sem enviar a senha: só os 5 primeiros caracteres de um código calculado a partir dela saem do computador. Se a senha aparecer, troque-a em todos os lugares onde você a usa.",
    steps: [
      "No OpenDoo, abra a ação Ver se minhas senhas vazaram.",
      "Digite a senha na caixa protegida do OpenDoo. Nunca digite a senha na conversa.",
      "O OpenDoo calcula um código da senha e consulta só os 5 primeiros caracteres desse código. A senha não vai para a IA nem para a internet.",
      "Você vê quantas vezes ela apareceu em vazamentos, e a IA explica o que trocar primeiro.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        body: [
          "No site haveibeenpwned.com, a página Passwords faz a mesma consulta pelo navegador, também com só o começo do código. Na página inicial, dá para ver se o seu e-mail apareceu em algum vazamento.",
          "O gerenciador de senhas do Google Chrome, do Microsoft Edge e de apps como o Bitwarden também avisa quando uma senha salva aparece em vazamentos.",
        ],
      },
      {
        heading: "Como dá para conferir sem enviar a senha",
        body: [
          "O computador transforma a senha num código de 40 caracteres, e o código não deixa voltar para a senha. Só os 5 primeiros caracteres vão para a base, que devolve todos os códigos vazados que começam igual, centenas deles. A comparação final acontece no seu PC, então a base nunca sabe qual senha você conferiu.",
        ],
      },
      {
        heading: "Se a senha apareceu",
        list: [
          "Troque primeiro a do e-mail principal: quem entra nele consegue trocar as outras.",
          "Depois, as de banco e lojas, e todas as contas onde você repetiu essa senha.",
          "Use uma senha diferente em cada lugar, guardada num gerenciador de senhas.",
          "Ative a verificação em duas etapas onde der.",
        ],
        body: [],
      },
      {
        heading: "Os limites",
        body: [
          "Não aparecer não quer dizer que a senha é forte nem que nunca vazou: quer dizer que ela não está nos vazamentos que a base conhece. A ação confere uma senha, não o seu e-mail. E se alguém já entrou numa conta sua, troque a senha e encerre as outras sessões nas configurações daquela conta.",
        ],
      },
      {
        heading: "O que a IA pode e não pode fazer",
        body: [
          "A IA não vê a sua senha: ela recebe só quantas vezes a senha apareceu. A consulta usa os 5 primeiros caracteres de um código da senha, e a senha não sai do computador.",
        ],
      },
    ],
  },

  "fake-boleto": {
    title: "Como saber se um boleto é falso ou verdadeiro",
    metaTitle: "Como saber se o boleto é falso ou verdadeiro",
    description: "Antes de pagar, confira quem recebe o dinheiro, o banco, o valor e o vencimento na linha digitável, e veja os sinais de boleto falso.",
    answer:
      "Antes de pagar, confira no app do banco o nome e o CNPJ de quem recebe: num boleto falso, o recebedor não é a empresa que deveria cobrar. Os três primeiros números da linha digitável dizem o banco, e o valor também está nela. Na dúvida, peça a segunda via no site ou app oficial da empresa.",
    steps: [
      "No OpenDoo, abra a ação Este boleto é verdadeiro? e indique o PDF do boleto no computador ou digite a linha digitável.",
      "A IA lê o boleto e anota quem recebe, o CNPJ, o banco, o valor, o vencimento e a linha digitável.",
      "O OpenDoo confere os dígitos da linha digitável e se o banco, o valor e o vencimento que estão nos números batem com o que está impresso.",
      "A IA pesquisa o CNPJ de quem recebe na internet. Antes de abrir cada página, o OpenDoo mostra o endereço e pede a sua permissão. Os links do boleto são analisados sem visitar.",
      "Você recebe o veredito (não achei sinais de problema, tem sinais de alerta ou tem cara de golpe), o que foi conferido e o que não deu para conferir.",
    ],
    sections: [
      {
        heading: "Como conferir sem o OpenDoo",
        list: [
          "No app do banco, antes de confirmar o pagamento, leia o nome e o CNPJ do beneficiário. Se não for a empresa que você conhece, pare.",
          "Os três primeiros números da linha digitável são o código do banco (001 é o Banco do Brasil, 237 o Bradesco, 341 o Itaú). Confira se bate com o banco impresso.",
          "Os últimos dez números da linha digitável trazem o valor. Se o valor digitado não bate com o da cobrança, desconfie.",
          "Consulte o CNPJ no site da Receita Federal e veja se o nome e a situação batem.",
          "Veja no app do banco a área de boletos do DDA, que mostra os boletos registrados no seu CPF.",
        ],
        body: [],
      },
      {
        heading: "Os limites",
        body: [
          "Nenhuma conferência garante que um boleto é verdadeiro. Um golpista pode usar um CNPJ real ou um boleto registrado em outro banco. Por isso a IA nunca diz que o boleto é 100% verdadeiro: diz o que encontrou e como confirmar. O caminho mais seguro é sempre pedir a segunda via pelo canal oficial da empresa.",
          "Se o PDF for uma foto, sem texto, a IA pede para você digitar a linha digitável, o nome e o CNPJ de quem recebe.",
        ],
      },
      {
        heading: "O que a IA pode e não pode fazer",
        body: [
          "A IA lê o boleto que você indicar, pesquisa o CNPJ de quem recebe e analisa os links sem tocar no site. Ela nunca paga o boleto e nunca acessa a sua conta no banco.",
          "O que ela lê do boleto vai para o serviço de IA que você conectou. A pesquisa do CNPJ usa o DuckDuckGo Search, uma ferramenta da comunidade que o OpenDoo ainda não revisou; na primeira vez, o app pergunta se você quer usá-la.",
        ],
      },
    ],
  },

  "summarize-youtube-video": {
    title: "Como resumir um vídeo do YouTube com IA, de graça",
    metaTitle: "Resumir vídeo do YouTube com IA: como fazer de graça",
    description: "Resuma um vídeo do YouTube em texto a partir da legenda, com os pontos principais na ordem, usando a IA que você já tem ou uma IA gratuita.",
    answer:
      "Uma IA resume um vídeo do YouTube lendo a legenda dele, mesmo a automática. Você pode abrir a transcrição no próprio YouTube e colar numa IA, ou usar a ação Resumir um vídeo do YouTube do OpenDoo, que busca a legenda e entrega os pontos principais na ordem. É grátis se você usar uma IA gratuita.",
    steps: [
      "No OpenDoo, abra a ação Resumir um vídeo do YouTube e cole o link do vídeo.",
      "O OpenDoo mostra o endereço e pede a sua permissão antes de buscar a legenda.",
      "A IA resume em até 6 pontos principais, na ordem em que aparecem, e diz para quem o vídeo vale a pena.",
      "Em vídeos longos, ela avisa até onde o resumo cobre.",
    ],
    sections: [
      {
        heading: "Como fazer sem o OpenDoo",
        body: [
          "No YouTube pelo computador, abra a descrição do vídeo, clique em mais e depois em Mostrar transcrição. Copie o texto, cole numa IA e peça um resumo em tópicos. Em vídeos longos, cole em partes.",
        ],
      },
      {
        heading: "Quando vale a pena",
        body: [
          "Resumo funciona melhor em vídeo em que a fala carrega o conteúdo: aulas, palestras, tutoriais, notícias e análises de produto. Em vídeo de música, jogo ou vlog com pouca fala, o resumo diz pouco, porque a legenda tem pouco a resumir.",
        ],
      },
      {
        heading: "Quanto custa",
        body: [
          "O OpenDoo é gratuito. O resumo é feito pela IA que você conectar: com uma IA local, como LM Studio ou Ollama, ou com o plano grátis do Gemini, não há custo. Com uma assinatura, ele usa a sua conta.",
        ],
      },
      {
        heading: "Os limites",
        list: [
          "Só funciona em vídeos com legenda, mesmo que automática. Sem legenda, a IA avisa e não inventa o conteúdo.",
          "O resumo vem do que é falado. O que só aparece na imagem, como um gráfico, fica de fora.",
          "Em vídeos muito longos, ela lê uma parte e diz até onde o resumo cobre.",
          "As legendas vêm de um caminho interno do YouTube, que pode mudar. Se mudar, a ação pode parar de funcionar até uma atualização do OpenDoo.",
        ],
        body: [],
      },
      {
        heading: "O que a IA pode e não pode fazer",
        body: [
          "A IA busca a legenda do vídeo na internet e não envia nada além do endereço do vídeo. A ferramenta que busca a legenda é do próprio OpenDoo.",
        ],
      },
    ],
  },
};
