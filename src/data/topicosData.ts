export interface Pergunta {
  cenario: string;
  opcaoA: string;
  opcaoB: string;
  correta: 'A' | 'B';
  explicacaoA: string;
  explicacaoB: string;
}

export interface Topico {
  id: number;
  titulo: string;
  comoFunciona: string;
  sinaisAlerta: string[];
  dicaVovoTech: string[];
  perguntas: Pergunta[];
}

export const TOPICOS_GOLPES: Topico[] = [
  {
    id: 1,
    titulo: 'O Golpe do Falso Parente no WhatsApp',
    comoFunciona:
      'Um criminoso pega a foto de um filho, neto ou sobrinho na internet, cria um número novo no WhatsApp e envia mensagem fingindo ser seu parente pedindo dinheiro urgente para pagar uma conta.',
    sinaisAlerta: [
      'Mensagem de número desconhecido usando foto de familiar.',
      'Pedido urgente de transferência via Pix.',
      'Conta bancária de destino está no nome de um estranho.'
    ],
    dicaVovoTech: [
      'NUNCA faça Pix ou transferência na hora.',
      'Ligue para o número antigo e habitual do seu parente.',
      'Peça uma chamada de vídeo antes de enviar qualquer valor.'
    ],
    perguntas: [
      {
        cenario: 'Um número novo com a foto do seu filho manda mensagem: "Mãe, troquei de número e meu app do banco travou. Faz um Pix de R$ 950 para meu amigo pagar um boleto urgente?"',
        opcaoA: 'Faço o Pix na hora para ajudar meu filho.',
        opcaoB: 'Não transfiro e ligo para o número antigo dele para confirmar.',
        correta: 'B',
        explicacaoA: 'Você escolheu transferir sem confirmar. Golpistas usam fotos públicas e criam senso de urgência para levar seu dinheiro antes de você falar com seu filho verdadeiro.',
        explicacaoB: 'Golpistas usam a pressa e contas de terceiros. Ligar para o número antigo desmascara a farsa na hora.'
      },
      {
        cenario: 'O suposto parente diz que está em reunião e não pode atender ligação, pedindo para resolver tudo só por mensagem de texto.',
        opcaoA: 'Aguardo ele sair da reunião ou ligo para outro familiar.',
        opcaoB: 'Transferir logo já que ele está ocupado.',
        correta: 'A',
        explicacaoA: 'Esperar ou falar com outro familiar quebra a armadilha da pressa criada pelo golpista.',
        explicacaoB: 'O golpista sempre inventa desculpas como reunião ou microfone quebrado justamente para você não ouvir a voz diferente dele.'
      },
      {
        cenario: 'Na hora de confirmar o Pix, aparece o nome "Carlos Eduardo Silva", mas seu neto se chama Lucas.',
        opcaoA: 'Cancelo o Pix imediatamente e bloqueio o número.',
        opcaoB: 'Concluo o Pix porque deve ser conta de um colega dele.',
        correta: 'A',
        explicacaoA: 'Conferir o nome completo do destinatário antes de digitar a senha impede que o dinheiro vá para laranjas.',
        explicacaoB: 'Transferir para o nome de um desconhecido é o objetivo do golpista; depois que o Pix é feito, o dinheiro some da conta.'
      },
      {
        cenario: 'Como proteger sua própria foto do WhatsApp para que golpistas não a copiem?',
        opcaoA: 'Deixar a foto visível para qualquer pessoa na internet.',
        opcaoB: 'Configurar em Privacidade > Foto do perfil > "Meus contatos".',
        correta: 'B',
        explicacaoA: 'Quando a foto fica aberta para "Todos", qualquer criminoso baixa sua imagem para criar um perfil falso e enganar sua família.',
        explicacaoB: 'Restringir a foto apenas aos seus contatos impede que estranhos copiem sua imagem.'
      },
      {
        cenario: 'Você recebeu mensagem dizendo: "Oi pai, anota meu número novo aí, o antigo quebrou". O que fazer primeiro?',
        opcaoA: 'Apagar o número antigo e salvar o novo imediatamente.',
        opcaoB: 'Manter o número antigo e ligar para ele para testar se realmente quebrou.',
        correta: 'B',
        explicacaoA: 'Se você apagar o número antigo, perde o contato verdadeiro do seu filho e passa a conversar apenas com o criminoso.',
        explicacaoB: 'Na maioria das vezes o telefone antigo continua funcionando normalmente e seu parente avisa que é golpe.'
      },
      {
        cenario: 'Um número desconhecido com foto da sua sobrinha pede o código de 6 dígitos que acabou de chegar no seu SMS.',
        opcaoA: 'Jamais informo esse código para ninguém.',
        opcaoB: 'Envio o código para ajudar ela a recuperar a conta.',
        correta: 'A',
        explicacaoA: 'Esse código é a chave do seu próprio WhatsApp; mantê-lo em segredo impede a clonagem da sua conta.',
        explicacaoB: 'Ao enviar esses 6 dígitos, o golpista rouba o seu WhatsApp e passa a pedir dinheiro para todos os seus amigos.'
      },
      {
        cenario: 'Se você descobrir que estão usando sua foto para pedir dinheiro aos seus amigos, qual a atitude certa?',
        opcaoA: 'Avisar familiares e registrar um Boletim de Ocorrência.',
        opcaoB: 'Não fazer nada e esperar o golpista parar sozinho.',
        correta: 'A',
        explicacaoA: 'Alertar seus contatos rapidamente evita que parentes e amigos transfiram dinheiro achando que é você.',
        explicacaoB: 'Enquanto você não avisa, o criminoso continua enviando mensagens para toda a sua lista de conhecidos.'
      },
      {
        cenario: 'O falso parente promete: "Me empresta R$ 600 agora que às 18h te devolvo em dobro".',
        opcaoA: 'Desconfio na hora: promessa de urgência e devolução fácil é golpe.',
        opcaoB: 'Aproveito para ajudar e receber o valor de volta à noite.',
        correta: 'A',
        explicacaoA: 'Golpistas usam promessas de devolução rápida ou vantagem financeira para convencer a vítima a transferir sem pensar.',
        explicacaoB: 'Ninguém devolve dinheiro à noite; assim que recebe o Pix, o criminoso bloqueia você.'
      },
      {
        cenario: 'Você pediu uma chamada de vídeo e a pessoa recusou dizendo que a câmera está quebrada.',
        opcaoA: 'Não envio dinheiro nenhum até falar pessoalmente ou por voz.',
        opcaoB: 'Acredito na história da câmera quebrada e faço a transferência.',
        correta: 'A',
        explicacaoA: 'Sem ver o rosto ou ouvir a voz conhecida no número antigo, nunca se deve enviar nenhum centavo.',
        explicacaoB: 'A desculpa da câmera quebrada é usada para esconder o rosto do criminoso.'
      },
      {
        cenario: 'Qual regra de ouro resume a proteção contra o golpe do falso parente?',
        opcaoA: 'Confiar sempre na foto do perfil do WhatsApp.',
        opcaoB: 'Confirmar por voz ou vídeo no número antigo antes de qualquer Pix.',
        correta: 'B',
        explicacaoA: 'A foto do perfil pode ser copiada por qualquer pessoa em segundos e não prova a identidade de ninguém.',
        explicacaoB: 'Confirmar pelo número antigo garante que você está falando realmente com seu familiar.'
      }
    ]
  },
  {
    id: 2,
    titulo: 'Falsa Central Telefônica de Banco (0800 Falso)',
    comoFunciona:
      'Você recebe uma ligação ou SMS dizendo que foi aprovada uma compra alta no seu cartão e pedem para você digitar senhas ou ligar para um número 0800 falso.',
    sinaisAlerta: [
      'Ligação automática pedindo para digitar 1 ou 2 para cancelar compra.',
      'Atendente pede sua senha do cartão ou do aplicativo do banco.',
      'Pedido para fazer um Pix de "teste" ou "estorno" para cancelar a compra.'
    ],
    dicaVovoTech: [
      'Desligue imediatamente e aguarde 5 minutos.',
      'Ligue você mesmo para o número oficial impresso atrás do seu cartão.',
      'Bancos NUNCA pedem senha nem Pix para cancelar compras.'
    ],
    perguntas: [
      {
        cenario: 'Uma gravação liga dizendo: "Compra de R$ 2.400 aprovada nas Casas Bahia. Se não reconhece, digite 2". O que você faz?',
        opcaoA: 'Desligo o telefone na hora e abro o app oficial do meu banco.',
        opcaoB: 'Digito 2 e passo meus dados para o atendente cancelar.',
        correta: 'A',
        explicacaoA: 'Desligar e conferir direto no aplicativo oficial do banco corta o contato com a central falsa.',
        explicacaoB: 'Ao digitar 2, você é transferido para uma quadrilha que vai pedir suas senhas e dados do cartão.'
      },
      {
        cenario: 'Chega um SMS: "Compra suspeita de R$ 1.800. Caso não reconheça ligue 0800-887-XXXX".',
        opcaoA: 'Ligo no 0800 que veio na mensagem SMS.',
        opcaoB: 'Ignoro o SMS e ligo apenas no telefone escrito atrás do meu cartão físico.',
        correta: 'B',
        explicacaoA: 'Esse 0800 pertence aos próprios golpistas, que fingem ser atendentes do seu banco.',
        explicacaoB: 'O número impresso no verso do seu cartão físico é o único canal telefônico garantido do seu banco.'
      },
      {
        cenario: 'O suposto gerente do banco pede sua senha de 4 dígitos para "bloquear o cartão clonado no sistema".',
        opcaoA: 'Nunca informo minha senha para nenhum atendente.',
        opcaoB: 'Informo a senha porque ele já sabia meu nome e CPF.',
        correta: 'A',
        explicacaoA: 'A senha é pessoal e intransferível; nenhum funcionário verdadeiro do banco tem permissão para pedi-la.',
        explicacaoB: 'Nome e CPF vazam facilmente na internet, mas sem a sua senha o golpista não consegue usar sua conta.'
      },
      {
        cenario: 'O falso atendente diz que para estornar uma compra falsa você precisa fazer um Pix para uma "conta de segurança do Banco Central".',
        opcaoA: 'Desligo imediatamente! Não existe conta de estorno via Pix.',
        opcaoB: 'Faço o Pix para receber o dinheiro de volta.',
        correta: 'A',
        explicacaoA: 'Nenhum banco nem o Banco Central pedem transferência Pix para cancelar compras.',
        explicacaoB: 'Fazer esse Pix significa transferir seu próprio dinheiro diretamente para a conta dos criminosos.'
      },
      {
        cenario: 'Quando você desliga uma ligação suspeita, por que deve esperar alguns minutos ou usar outro telefone para ligar ao banco?',
        opcaoA: 'Porque golpistas podem prender a linha telefônica fixa por alguns segundos.',
        opcaoB: 'Não precisa esperar, pode discar no mesmo segundo.',
        correta: 'A',
        explicacaoA: 'Em telefones fixos, o golpista segura a linha e coloca um som falso de discagem para fingir que você ligou ao banco.',
        explicacaoB: 'Se você discar imediatamente no telefone fixo, pode continuar falando com o mesmo golpista na linha presa.'
      },
      {
        cenario: 'O atendente pede para você entrar no aplicativo do banco enquanto está na ligação com ele.',
        opcaoA: 'Sigo as instruções dele dentro do aplicativo.',
        opcaoB: 'Encerro a chamada na hora sem abrir o app do banco.',
        correta: 'B',
        explicacaoA: 'Durante a ligação, o golpista dita códigos de barras ou chaves Pix disfarçados de "protocolo de cancelamento".',
        explicacaoB: 'Desligar a chamada impede que o criminoso manipule você dentro do aplicativo financeiro.'
      },
      {
        cenario: 'Um SMS avisa que seus pontos do cartão vão expirar hoje e traz um link para resgatar.',
        opcaoA: 'Clico no link para não perder meus pontos.',
        opcaoB: 'Não clico no link e consulto meus pontos direto no app oficial do banco.',
        correta: 'B',
        explicacaoA: 'Esse link abre uma página falsa idêntica à do banco para roubar o número e a senha do seu cartão.',
        explicacaoB: 'Consultar direto no aplicativo oficial evita cair em páginas falsas de phishing.'
      },
      {
        cenario: 'O falso funcionário pede foto da frente e do verso do seu cartão para "validar o chip".',
        opcaoA: 'Jamais envio foto do meu cartão para ninguém.',
        opcaoB: 'Mando a foto cobrindo apenas o nome.',
        correta: 'A',
        explicacaoA: 'Proteger os números e o código de segurança do cartão impede compras online indevidas.',
        explicacaoB: 'Mesmo sem o nome, com o número do cartão, validade e código de 3 dígitos do verso, eles fazem compras na internet.'
      },
      {
        cenario: 'Como saber se realmente existe uma compra estranha no seu cartão?',
        opcaoA: 'Conferindo a fatura ou extrato direto no aplicativo oficial do banco.',
        opcaoB: 'Acreditando no SMS recebido.',
        correta: 'A',
        explicacaoA: 'O extrato dentro do aplicativo oficial mostra em tempo real apenas as transações verdadeiras.',
        explicacaoB: 'Mensagens SMS são enviadas em massa por golpistas para assustar clientes que nem sequer fizeram compras.'
      },
      {
        cenario: 'Se você acabou informando dados em uma ligação suspeita, qual o primeiro passo?',
        opcaoA: 'Bloquear o cartão pelo app oficial e ligar imediatamente para a central verdadeira do banco.',
        opcaoB: 'Esperar a fatura fechar no mês seguinte.',
        correta: 'A',
        explicacaoA: 'Bloquear o cartão imediatamente impede que os golpistas consigam concluir qualquer transação.',
        explicacaoB: 'Esperar até o mês seguinte dá tempo livre para os criminosos gastarem todo o seu limite.'
      }
    ]
  },
  {
    id: 3,
    titulo: 'Links Falsos de Benefícios e Revisão do INSS',
    comoFunciona:
      'Mensagens no WhatsApp, Facebook ou SMS prometem "dinheiro esquecido", "14º salário" ou "revisão de aposentadoria" se você clicar em um link e digitar seu CPF e senha.',
    sinaisAlerta: [
      'Promessas de dinheiro fácil ou abono extra via mensagem.',
      'Links estranhos que não terminam em ".gov.br".',
      'Pedido da sua senha do portal Gov.br ou foto de documentos.'
    ],
    dicaVovoTech: [
      'Nunca clique em links de benefícios enviados por mensagens.',
      'Consulte tudo apenas no aplicativo oficial "Meu INSS".',
      'Em caso de dúvida, vá pessoalmente a uma agência do INSS ou ligue 135.'
    ],
    perguntas: [
      {
        cenario: 'Você recebe no grupo do WhatsApp: "Governo liberou saque de R$ 2.800 para aposentados! Clique aqui e consulte pelo CPF".',
        opcaoA: 'Clico no link e digito meu CPF para ver se tenho direito.',
        opcaoB: 'Não clico no link e não compartilho a mensagem no grupo.',
        correta: 'B',
        explicacaoA: 'Esses links roubam seus dados pessoais e instalam vírus no celular para acessar aplicativos bancários.',
        explicacaoB: 'O governo não envia links de saque por WhatsApp; ignorar e não repassar protege você e o grupo.'
      },
      {
        cenario: 'Qual é o endereço oficial dos sites do Governo Federal no Brasil?',
        opcaoA: 'Sempre terminam com ".gov.br".',
        opcaoB: 'Terminam com ".com.br/beneficio-gratis".',
        correta: 'A',
        explicacaoA: 'Apenas órgãos governamentais oficiais podem registrar domínios terminados em ".gov.br".',
        explicacaoB: 'Endereços terminados em ".com.br", ".site" ou ".online" podem ser criados por golpistas.'
      },
      {
        cenario: 'Um site pede sua senha do Gov.br e pede para você fazer reconhecimento facial para liberar a "Prova de Vida online".',
        opcaoA: 'Faço o reconhecimento facial no site enviado pelo link.',
        opcaoB: 'Fecho o site! Só faço Prova de Vida pelo app oficial Meu INSS ou no meu banco.',
        correta: 'B',
        explicacaoA: 'Os golpistas gravam o vídeo do seu rosto e usam sua biometria facial para abrir contas bancárias e pedir empréstimos no seu nome.',
        explicacaoB: 'Usar apenas o aplicativo oficial Meu INSS ou o caixa do seu banco garante que sua biometria não será roubada.'
      },
      {
        cenario: 'Qual é o telefone oficial da Central de Atendimento do INSS?',
        opcaoA: 'Número 135.',
        opcaoB: 'Qualquer número de celular que manda mensagem no WhatsApp.',
        correta: 'A',
        explicacaoA: 'O telefone 135 é o canal oficial gratuito de atendimento do INSS em todo o país.',
        explicacaoB: 'O INSS não entra em contato por números de celular comuns no WhatsApp pedindo documentos.'
      },
      {
        cenario: 'Alguém liga dizendo ser advogado do INSS e cobra uma taxa via Pix para liberar um atrasado da aposentadoria.',
        opcaoA: 'Não pago nada! O INSS nunca cobra taxa para liberar benefícios.',
        opcaoB: 'Pago a taxa para receber o dinheiro atrasado mais rápido.',
        correta: 'A',
        explicacaoA: 'Nenhum órgão público ou advogado sério cobra Pix antecipado para liberar precatórios ou atrasados.',
        explicacaoB: 'Após receber esse Pix, o golpista inventa novas taxas e nunca envia benefício nenhum.'
      },
      {
        cenario: 'Chega um e-mail dizendo: "Seu CPF foi suspenso! Clique aqui para regularizar em 24 horas".',
        opcaoA: 'Clico desesperado para não perder minha aposentadoria.',
        opcaoB: 'Apago o e-mail, pois a Receita Federal não envia links de ameaça.',
        correta: 'B',
        explicacaoA: 'O medo de ter o CPF bloqueado leva a vítima a preencher formulários falsos com todos os seus dados.',
        explicacaoB: 'A situação do CPF só deve ser consultada diretamente no site oficial da Receita Federal (.gov.br).'
      },
      {
        cenario: 'Você quer saber se tem "valores a receber" (dinheiro esquecido em bancos). Onde deve consultar?',
        opcaoA: 'Apenas no site oficial valoresareceber.bcb.gov.br.',
        opcaoB: 'Em anúncios patrocinados no Facebook ou Instagram.',
        correta: 'A',
        explicacaoA: 'O site valoresareceber.bcb.gov.br é o único endereço verdadeiro e gratuito do Banco Central.',
        explicacaoB: 'Anúncios em redes sociais levam a páginas falsas que cobram taxas inexistentes para liberar o saque.'
      },
      {
        cenario: 'Um conhecido encaminhou uma corrente sobre "14º salário do INSS já aprovado". O que fazer?',
        opcaoA: 'Avisar o amigo que é notícia falsa e não clicar no link.',
        opcaoB: 'Repassar para todos os amigos da família.',
        correta: 'A',
        explicacaoA: 'Alertar o remetente interrompe a corrente e evita que outras pessoas cliquem no link malicioso.',
        explicacaoB: 'Repassar boatos com links coloca familiares e amigos em risco de terem seus dados roubados.'
      },
      {
        cenario: 'Para acessar o aplicativo Meu INSS com segurança, onde você deve baixá-lo?',
        opcaoA: 'Apenas na loja oficial do celular (Play Store no Android ou App Store no iPhone).',
        opcaoB: 'Por um arquivo enviado no WhatsApp.',
        correta: 'A',
        explicacaoA: 'As lojas oficiais verificam a autenticidade do aplicativo do Governo Federal.',
        explicacaoB: 'Arquivos enviados pelo WhatsApp (.apk) costumam ser programas espiões que roubam senhas do celular.'
      },
      {
        cenario: 'Alguém pede sua senha do Gov.br por telefone para "atualizar seu cadastro".',
        opcaoA: 'Recuso na hora, pois a senha Gov.br é pessoal e intransferível.',
        opcaoB: 'Passo a senha para facilitar o atendimento.',
        correta: 'A',
        explicacaoA: 'Proteger sua senha Gov.br impede alterações cadastrais e contratações indevidas em seu nome.',
        explicacaoB: 'Com a senha do Gov.br, o criminoso acessa seu imposto de renda, benefícios do INSS e assinatura digital.'
      }
    ]
  },
  {
    id: 4,
    titulo: 'Golpe da Falsa Devolução de Pix',
    comoFunciona:
      'Um desconhecido faz um Pix para sua conta, entra em contato dizendo que transferiu por engano e pede para você devolver o dinheiro para uma OUTRA chave Pix (de outra pessoa).',
    sinaisAlerta: [
      'Recebimento inesperado de Pix de pessoa desconhecida.',
      'Pedido para devolver o valor para um CPF ou chave diferente de quem enviou.',
      'História emocionante ou desesperada para você devolver rápido.'
    ],
    dicaVovoTech: [
      'NUNCA faça um novo Pix para outra chave.',
      'Use sempre o botão oficial "Devolver Pix" dentro do extrato do seu banco.',
      'Esse botão devolve o valor automaticamente para a exata conta de origem.'
    ],
    perguntas: [
      {
        cenario: 'Caiu um Pix de R$ 400 na sua conta. Um homem liga chorando dizendo que errou o número e pede para devolver para a chave Pix da esposa dele.',
        opcaoA: 'Faço um Pix novo para a chave da esposa dele.',
        opcaoB: 'Uso apenas a função "Devolver" dentro do comprovante no app do meu banco.',
        correta: 'B',
        explicacaoA: 'Se você mandar para outra conta, o golpista aciona o banco alegando fraude e o banco retira outros R$ 400 da sua conta, deixando você no prejuízo.',
        explicacaoB: 'O botão oficial "Devolver" estorna o valor exatamente para a conta de origem e encerra a transação com segurança.'
      },
      {
        cenario: 'Por que o golpista pede para devolver o Pix em uma conta diferente da que enviou?',
        opcaoA: 'Para depois pedir o bloqueio da conta original pelo Mecanismo Especial de Devolução (MED) e ficar com o dinheiro duas vezes.',
        opcaoB: 'Porque o aplicativo dele está sem bateria.',
        correta: 'A',
        explicacaoA: 'Usando a devolução oficial do banco, você cancela a transação original e impede o golpe duplo.',
        explicacaoB: 'A história da bateria ou conta bloqueada é apenas desculpa para desviar o dinheiro para uma segunda conta.'
      },
      {
        cenario: 'Você recebeu uma mensagem no WhatsApp mostrando um comprovante de Pix de R$ 1.200, mas o dinheiro não aparece no extrato do seu banco.',
        opcaoA: 'Não entrego nenhum produto nem devolvo nada até o valor cair de verdade no extrato.',
        opcaoB: 'Acredito na foto do comprovante e libero o que ele pediu.',
        correta: 'A',
        explicacaoA: 'Somente o extrato do seu próprio aplicativo bancário confirma se o dinheiro realmente entrou.',
        explicacaoB: 'Golpistas montam comprovantes falsos ou agendam um Pix para o dia seguinte e cancelam logo depois.'
      },
      {
        cenario: 'Qual a diferença entre "Pix Agendado" e "Pix Concluído" no comprovante?',
        opcaoA: 'Pix Agendado ainda não foi pago e pode ser cancelado antes da data.',
        opcaoB: 'Os dois significam que o dinheiro já está na sua conta.',
        correta: 'A',
        explicacaoA: 'Conferir se o status está como "Concluído/Pago" evita cair no golpe do agendamento cancelado.',
        explicacaoB: 'No Pix Agendado nenhum centavo saiu da conta do pagador ainda; ele pode cancelar em segundos.'
      },
      {
        cenario: 'Se você realmente recebeu um Pix por engano de alguém e quer devolver corretamente, onde clicar?',
        opcaoA: 'No extrato do banco > clicar no Pix recebido > selecionar "Devolver Pix".',
        opcaoB: 'Na opção "Transferir" digitando o telefone de quem ligou.',
        correta: 'A',
        explicacaoA: 'A função "Devolver Pix" vincula a devolução ao recebimento original e protege você juridicamente.',
        explicacaoB: 'Fazer uma transferência comum cria uma nova operação desvinculada, abrindo brecha para fraude.'
      },
      {
        cenario: 'Um comprador diz que fez um Pix maior sem querer (ex: R$ 500 em vez de R$ 50) e pede o troco em dinheiro vivo na hora.',
        opcaoA: 'Confiro meu extrato bancário antes de qualquer coisa; se não entrou nada, é golpe.',
        opcaoB: 'Dou os R$ 450 de troco em dinheiro para não perder a venda.',
        correta: 'A',
        explicacaoA: 'Conferir seu saldo real antes de entregar troco impede que você perca dinheiro vivo.',
        explicacaoB: 'O comprador mostra uma tela falsa no celular dele e vai embora com os seus R$ 450 em espécie.'
      },
      {
        cenario: 'Chega um e-mail dizendo: "Você recebeu um Pix de R$ 1.500! Clique aqui para aceitar e resgatar o valor".',
        opcaoA: 'Apago na hora! Pix cai direto na conta, não precisa clicar em link para aceitar.',
        opcaoB: 'Clico no link para liberar o dinheiro.',
        correta: 'A',
        explicacaoA: 'O sistema Pix é automático e nunca exige cliques em links externos para creditar valores.',
        explicacaoB: 'Esse link leva a uma página maliciosa que tenta capturar sua senha bancária.'
      },
      {
        cenario: 'Para evitar perdas grandes caso alguém pegue seu celular desbloqueado na rua, o que configurar no app do banco?',
        opcaoA: 'Reduzir o limite diário do Pix para um valor pequeno (ex: R$ 200 ou R$ 300).',
        opcaoB: 'Deixar o limite de Pix ilimitado.',
        correta: 'A',
        explicacaoA: 'Um limite baixo protege suas economias e dá tempo de bloquear a conta em caso de perda ou roubo.',
        explicacaoB: 'Limites altos permitem que criminosos esvaziem toda a sua reserva em uma única transferência.'
      },
      {
        cenario: 'Qual chave Pix é mais segura para passar a desconhecidos em compras ou vendas?',
        opcaoA: 'Chave Aleatória (código gerado pelo banco), pois não expõe seu CPF nem telefone.',
        opcaoB: 'Sempre passar CPF e data de nascimento juntos.',
        correta: 'A',
        explicacaoA: 'A chave aleatória funciona normalmente para receber dinheiro sem revelar seus dados pessoais.',
        explicacaoB: 'Entregar CPF e telefone facilita que golpistas procurem outros dados seus para aplicar golpes.'
      },
      {
        cenario: 'Se alguém insistir e ameaçar você pelo telefone para devolver o Pix em outra conta:',
        opcaoA: 'Faço a devolução apenas pelo botão oficial do banco e bloqueio o contato.',
        opcaoB: 'Fico com medo e transfiro para a conta que ele mandou.',
        correta: 'A',
        explicacaoA: 'Devolver pelo botão oficial mostra boa-fé, devolve o valor à origem e encerra qualquer contato com o criminoso.',
        explicacaoB: 'Ceder à pressão e enviar para terceiros faz você perder o seu próprio dinheiro.'
      }
    ]
  },
  {
    id: 5,
    titulo: 'Cobrança e Boletos Bancários Fraudulentos',
    comoFunciona:
      'Golpistas enviam boletos falsos de plano de saúde, condomínio, água, luz ou taxas falsas de entrega dos Correios por e-mail ou WhatsApp com o código de barras adulterado.',
    sinaisAlerta: [
      'Boleto enviado por número de WhatsApp desconhecido.',
      'Nome do beneficiário (quem recebe) diferente da empresa real.',
      'Mensagem cobrando taxa de alfândega ou Correios para liberar encomenda.'
    ],
    dicaVovoTech: [
      'Antes de confirmar a senha, leia o nome completo e o CNPJ do recebedor na tela.',
      'Baixe boletos apenas pelo site ou aplicativo oficial da empresa.',
      'Desconfie de descontos exagerados para pagamento imediato via Pix.'
    ],
    perguntas: [
      {
        cenario: 'Você vai pagar o boleto do seu plano de saúde no app do banco e na tela aparece como recebedor "João Marcos Serviços Ltda" em vez do nome do plano.',
        opcaoA: 'Cancelo o pagamento na hora, pois o recebedor não é o plano de saúde.',
        opcaoB: 'Pago assim mesmo porque o valor está igual.',
        correta: 'A',
        explicacaoA: 'Conferir o nome do beneficiário na tela final do banco garante que o dinheiro vai para a empresa certa.',
        explicacaoB: 'O boleto foi adulterado: você pagaria ao golpista e continuaria em dívida com o plano de saúde.'
      },
      {
        cenario: 'Chega um SMS: "Correios: Seu pacote está retido na alfândega. Pague a taxa de R$ 37,90 neste link para liberar".',
        opcaoA: 'Não clico! Os Correios não mandam SMS com link de cobrança.',
        opcaoB: 'Clico e pago rápido para minha encomenda não voltar.',
        correta: 'A',
        explicacaoA: 'Rastreamentos e eventuais taxas reais só devem ser consultados no site ou app oficial dos Correios.',
        explicacaoB: 'Esse link leva a um site falso que rouba o dinheiro do Pix e os dados do seu cartão.'
      },
      {
        cenario: 'Você pede a segunda via da conta de luz pesquisando no Google e clica no primeiro anúncio que aparece.',
        opcaoA: 'Verifico se o endereço do site é realmente da companhia de energia antes de baixar o boleto.',
        opcaoB: 'Baixo qualquer PDF que aparecer primeiro sem olhar o endereço.',
        correta: 'A',
        explicacaoA: 'Conferir o endereço oficial evita sites patrocinados falsos criados para emitir boletos adulterados.',
        explicacaoB: 'Golpistas pagam anúncios no topo das buscas para distribuir boletos falsos de luz, água e IPVA.'
      },
      {
        cenario: 'Um número no WhatsApp se passa pelo financeiro do seu condomínio e manda um boleto com 15% de desconto se pagar hoje.',
        opcaoA: 'Confirmo com o síndico ou na administradora oficial antes de pagar.',
        opcaoB: 'Pago na hora para aproveitar o desconto.',
        correta: 'A',
        explicacaoA: 'Confirmar diretamente com o síndico ou administradora evita cair em boletos falsos.',
        explicacaoB: 'Descontos fora do padrão são usados para apressar o morador antes que ele confira os dados.'
      },
      {
        cenario: 'Ao ler um boleto impresso, você percebe que o código de barras está borrado e alguém mandou os números digitados por mensagem.',
        opcaoA: 'Não pago esses números digitados e peço uma via oficial.',
        opcaoB: 'Digito os números enviados pelo desconhecido.',
        correta: 'A',
        explicacaoA: 'Pedir uma segunda via oficial garante que o código de barras pertence realmente ao credor.',
        explicacaoB: 'Os números digitados direcionam o pagamento para a conta bancária do criminoso.'
      },
      {
        cenario: 'Qual ferramenta gratuita dos bancos avisa automaticamente no celular quando um boleto verdadeiro é emitido no seu CPF?',
        opcaoA: 'DDA (Débito Direto Autorizado) dentro do app do próprio banco.',
        opcaoB: 'Grupos de avisos no WhatsApp.',
        correta: 'A',
        explicacaoA: 'O DDA mostra apenas boletos reais registrados no sistema bancário em seu CPF.',
        explicacaoB: 'Grupos de mensagens não têm vínculo bancário e são fontes frequentes de links falsos.'
      },
      {
        cenario: 'Você recebeu uma cobrança ameaçando protestar seu nome em cartório hoje se não pagar um Pix de R$ 190.',
        opcaoA: 'Desconfio e consulto gratuitamente no site oficial do Serasa ou cartório.',
        opcaoB: 'Faço o Pix assustado para não sujar meu nome.',
        correta: 'A',
        explicacaoA: 'Consultar os canais oficiais mostra se existe realmente alguma pendência em seu nome.',
        explicacaoB: 'Cartórios não enviam cobranças via WhatsApp nem pedem Pix para cancelar protestos.'
      },
      {
        cenario: 'No pagamento via QR Code Pix de uma conta de água ou luz, o que deve aparecer na tela de confirmação?',
        opcaoA: 'O nome oficial da concessionária de água ou luz.',
        opcaoB: 'O nome de uma pessoa física ou conta digital desconhecida.',
        correta: 'A',
        explicacaoA: 'O nome oficial da empresa confirma que o QR Code é legítimo.',
        explicacaoB: 'Contas de água e luz nunca são pagas para pessoas físicas.'
      },
      {
        cenario: 'Se você acabou pagando um boleto falso, qual a medida imediata?',
        opcaoA: 'Contatar o banco imediatamente com o comprovante e registrar Boletim de Ocorrência.',
        opcaoB: 'Jogar o comprovante fora.',
        correta: 'A',
        explicacaoA: 'O comprovante permite ao banco rastrear a instituição recebedora e tentar bloquear os valores.',
        explicacaoB: 'Sem o comprovante fica muito mais difícil comprovar a fraude junto ao banco e à polícia.'
      },
      {
        cenario: 'Qual o hábito mais seguro antes de confirmar qualquer pagamento no celular?',
        opcaoA: 'Ler com calma o nome do recebedor e o valor final na tela.',
        opcaoB: 'Confirmar tudo rapidamente sem ler.',
        correta: 'A',
        explicacaoA: 'Ler a tela de resumo com calma bloqueia praticamente todas as fraudes de boleto e Pix.',
        explicacaoB: 'Confirmar sem ler impede que você perceba nomes estranhos ou valores alterados.'
      }
    ]
  },
  {
    id: 6,
    titulo: 'Falso Motoboy / Recolhimento de Cartão em Casa',
    comoFunciona:
      'Após ligar fingindo ser do banco, o golpista diz que seu cartão foi clonado e que um "motoboy da segurança" vai até sua casa buscar o cartão cortado ao meio para perícia.',
    sinaisAlerta: [
      'Qualquer pessoa dizendo que o banco vai mandar buscar seu cartão em casa.',
      'Pedido para cortar o cartão ao meio mantendo o chip intacto.',
      'Pedido para escrever a senha em um papel junto com o cartão.'
    ],
    dicaVovoTech: [
      'NENHUM banco manda motoboy ou funcionário buscar cartão na sua casa.',
      'Se precisar cancelar um cartão, destrua você mesmo o chip com uma tesoura.',
      'Nunca entregue cartão ou senha a estranhos na portaria.'
    ],
    perguntas: [
      {
        cenario: 'O suposto atendente do banco diz: "Para sua segurança, um portador credenciado vai passar aí em 20 minutos para recolher o cartão clonado".',
        opcaoA: 'Desligo na hora! Bancos nunca recolhem cartões na casa do cliente.',
        opcaoB: 'Deixo o cartão separado na portaria.',
        correta: 'A',
        explicacaoA: 'Nenhum banco envia portadores ou motoboys para buscar cartões cancelados na residência.',
        explicacaoB: 'Se você entregar o cartão, os criminosos vão usá-lo imediatamente para fazer compras e saques.'
      },
      {
        cenario: 'Por que o golpista pede para você cortar o cartão ao meio sem cortar o chip dourado?',
        opcaoA: 'Porque mesmo com o plástico cortado, o chip continua funcionando perfeitamente nas maquininhas.',
        opcaoB: 'Para ficar mais fácil de guardar no envelope.',
        correta: 'A',
        explicacaoA: 'Toda a informação eletrônica fica no chip; se ele estiver inteiro, o cartão continua ativo.',
        explicacaoB: 'O golpista manda cortar apenas o plástico para enganar você fazendo parecer que o cartão ficou inutilizado.'
      },
      {
        cenario: 'O falso atendente pede para você escrever uma carta de próprio punho relatando a clonagem e colocar sua senha no final.',
        opcaoA: 'Recuso na hora, pois é um truque para pegar minha assinatura e minha senha.',
        opcaoB: 'Escrevo a carta para ajudar na investigação do banco.',
        correta: 'A',
        explicacaoA: 'Recusar impede que os criminosos tenham acesso à sua senha pessoal.',
        explicacaoB: 'Com o chip intacto e a senha escrita no papel, a quadrilha limpa sua conta em poucos minutos.'
      },
      {
        cenario: 'O motoboy já chegou na frente da sua casa tocando o interfone para pegar o cartão. O que fazer?',
        opcaoA: 'Não abro o portão, não entrego nada e aviso um familiar ou a polícia.',
        opcaoB: 'Entrego o cartão para ele ir embora logo.',
        correta: 'A',
        explicacaoA: 'Manter o portão fechado e pedir ajuda garante sua segurança física e financeira.',
        explicacaoB: 'Entregar o cartão dá aos golpistas exatamente o que eles vieram buscar.'
      },
      {
        cenario: 'Como inutilizar de verdade um cartão vencido ou cancelado antes de jogar no lixo?',
        opcaoA: 'Cortando bem em cima do chip dourado e da tarja magnética.',
        opcaoB: 'Jogando o cartão inteiro no lixo comum.',
        correta: 'A',
        explicacaoA: 'Destruir o chip e a tarja impede qualquer leitura eletrônica futura.',
        explicacaoB: 'Um cartão inteiro no lixo ainda mostra seus números, validade e código de segurança.'
      },
      {
        cenario: 'O golpista diz que o motoboy vai mostrar um crachá do banco na porta.',
        opcaoA: 'Mesmo com crachá é golpe, pois crachás são falsificados facilmente.',
        opcaoB: 'Se tiver crachá, então é seguro entregar.',
        correta: 'A',
        explicacaoA: 'Como o serviço de recolhimento não existe, qualquer pessoa com crachá pedindo cartão é golpista.',
        explicacaoB: 'Criminosos imprimem crachás falsos com logotipos de bancos justamente para ganhar a confiança dos idosos.'
      },
      {
        cenario: 'Como você recebe um cartão novo quando o antigo vence?',
        opcaoA: 'Pelos Correios ou transportadora em envelope lacrado e bloqueado (sem nunca levar o antigo).',
        opcaoB: 'Trocando o antigo pelo novo na mão de um motoboy.',
        correta: 'A',
        explicacaoA: 'O cartão novo sempre chega bloqueado e nunca exige a entrega do cartão antigo.',
        explicacaoB: 'Bancos jamais fazem troca de cartão antigo por novo na porta de casa.'
      },
      {
        cenario: 'Se você tem porteiro no prédio, qual orientação deve deixar na portaria?',
        opcaoA: 'Nunca autorizar subida ou entrega de envelopes bancários para motoboys sem minha confirmação pessoal.',
        opcaoB: 'Deixar o porteiro resolver qualquer assunto de banco.',
        correta: 'A',
        explicacaoA: 'Orientar a portaria bloqueia a ação do falso motoboy antes mesmo dele interfonar.',
        explicacaoB: 'O porteiro pode achar que é uma entrega normal se não estiver avisado sobre esse golpe.'
      },
      {
        cenario: 'Durante a ligação, o golpista pede seu endereço completo para "confirmar o cadastro".',
        opcaoA: 'Não confirmo endereço nem dados pessoais em ligações recebidas.',
        opcaoB: 'Falo o endereço completo.',
        correta: 'A',
        explicacaoA: 'Não revelar seu endereço impede que os criminosos enviem alguém até a sua porta.',
        explicacaoB: 'O banco já possui seu cadastro; quem pede o endereço na ligação quer mandar o falso motoboy.'
      },
      {
        cenario: 'Qual frase você deve lembrar sempre sobre entrega de cartão?',
        opcaoA: 'Cartão e senha nunca saem da minha mão para estranhos.',
        opcaoB: 'Se o banco ligar pedindo, devo entregar.',
        correta: 'A',
        explicacaoA: 'Guardar essa regra protege você definitivamente contra o golpe do falso motoboy.',
        explicacaoB: 'O banco verdadeiro nunca liga pedindo para você entregar o cartão a ninguém.'
      }
    ]
  },
  {
    id: 7,
    titulo: 'Golpe do Falso Empréstimo Consignado',
    comoFunciona:
      'Anúncios ou mensagens oferecem empréstimo consignado com juros baixíssimos para aposentados, mas exigem um "depósito antecipado" de taxa, seguro ou imposto para liberar o dinheiro.',
    sinaisAlerta: [
      'Exigência de pagamento antecipado (taxa de cartório, IOF, seguro) para liberar crédito.',
      'Ofertas milagrosas pelo WhatsApp sem análise de crédito.',
      'Pedido para depositar a taxa na conta de uma pessoa física.'
    ],
    dicaVovoTech: [
      'NUNCA pague nenhum valor adiantado para conseguir empréstimo.',
      'Em empréstimos verdadeiros, qualquer tarifa é descontada do próprio valor emprestado.',
      'Contrate crédito apenas diretamente no seu banco de confiança.'
    ],
    perguntas: [
      {
        cenario: 'Uma financeira no WhatsApp aprova R$ 15.000 de empréstimo para você, mas pede um Pix de R$ 350 de "taxa de liberação" antes de depositar.',
        opcaoA: 'Não pago nada! Empréstimo legítimo nunca exige depósito antecipado.',
        opcaoB: 'Pago os R$ 350 para receber os R$ 15.000 logo.',
        correta: 'A',
        explicacaoA: 'O Banco Central proíbe qualquer cobrança antecipada para liberação de empréstimos.',
        explicacaoB: 'Não existe empréstimo de R$ 15.000: depois dos R$ 350, eles inventam outra taxa e somem com o dinheiro.'
      },
      {
        cenario: 'Quando você faz um empréstimo verdadeiro no banco, como são cobrados o IOF e os juros?',
        opcaoA: 'Já vêm descontados ou embutidos nas parcelas, sem precisar transferir dinheiro antes.',
        opcaoB: 'Você precisa fazer um Pix para um despachante.',
        correta: 'A',
        explicacaoA: 'Nos bancos autorizados, todos os encargos já estão incluídos no próprio contrato sem depósito prévio.',
        explicacaoB: 'Bancos sérios nunca pedem transferências para contas de despachantes ou terceiros.'
      },
      {
        cenario: 'Você recebe uma mensagem dizendo: "Você ganhou uma portabilidade de empréstimo que reduz sua parcela pela metade. Clique no link para assinar".',
        opcaoA: 'Não clico no link e procuro diretamente o gerente do meu banco.',
        opcaoB: 'Assino pelo link do WhatsApp.',
        correta: 'A',
        explicacaoA: 'Conversar diretamente com o seu banco garante que você veja as condições reais sem armadilhas.',
        explicacaoB: 'Ao clicar e fazer reconhecimento facial nesses links, os criminosos contratam um novo empréstimo no seu nome e desviam o valor.'
      },
      {
        cenario: 'Como bloquear seu benefício do INSS para que ninguém faça empréstimo consignado no seu nome sem sua autorização?',
        opcaoA: 'Ativando a opção "Bloquear/Desbloquear Benefício para Empréstimo" dentro do app Meu INSS.',
        opcaoB: 'Não existe como bloquear isso.',
        correta: 'A',
        explicacaoA: 'Deixar o benefício bloqueado no Meu INSS impede contratações indevidas por terceiros.',
        explicacaoB: 'O aplicativo Meu INSS possui essa função gratuita justamente para proteger aposentados e pensionistas.'
      },
      {
        cenario: 'O atendente diz que você tem o nome negativado, mas mesmo assim o empréstimo está liberado se pagar um "seguro fiança".',
        opcaoA: 'Recuso na hora, pois cobrança de seguro antecipado para negativado é golpe clássico.',
        opcaoB: 'Faço o pagamento do seguro.',
        correta: 'A',
        explicacaoA: 'Recusar evita perder dinheiro com falsas promessas de crédito fácil.',
        explicacaoB: 'Esse é um golpe muito comum que usa nomes falsos como "seguro fiança" ou "taxa de cartório" para tirar dinheiro da vítima.'
      },
      {
        cenario: 'Como verificar se uma financeira realmente existe e tem autorização para funcionar?',
        opcaoA: 'Consultando o CNPJ no site oficial do Banco Central do Brasil.',
        opcaoB: 'Olhando apenas a foto do perfil no WhatsApp.',
        correta: 'A',
        explicacaoA: 'O site do Banco Central (bcb.gov.br) lista todas as instituições financeiras legalizadas no país.',
        explicacaoB: 'Golpistas copiam logotipos e CNPJ de empresas reais para usar em perfis falsos do WhatsApp.'
      },
      {
        cenario: 'Alguém pede uma selfie sua segurando o documento de identidade pelo WhatsApp para "simular o valor do consignado".',
        opcaoA: 'Não envio! Com sua foto e documento, abrem contas e pedem empréstimos no seu nome.',
        opcaoB: 'Envio a foto para saber quanto posso pegar.',
        correta: 'A',
        explicacaoA: 'Não enviar selfie com documento protege sua identidade digital contra abertura de contas falsas.',
        explicacaoB: 'Essa selfie com RG ou CNH é exatamente o que os bancos digitais pedem para aprovar contas e créditos fraudulentos.'
      },
      {
        cenario: 'Você notou um desconto de empréstimo na sua folha do INSS que você nunca contratou. O que fazer?',
        opcaoA: 'Contestar imediatamente pelo app Meu INSS / telefone 135 e procurar o Procon ou Justiça.',
        opcaoB: 'Deixar descontar até acabar.',
        correta: 'A',
        explicacaoA: 'Contestar rapidamente suspende os descontos indevidos e garante o direito à devolução.',
        explicacaoB: 'Se você não reclamar, continuará pagando parcelas de um dinheiro que nunca recebeu.'
      },
      {
        cenario: 'Antes de assinar qualquer contrato de crédito, qual é a atitude mais prudente?',
        opcaoA: 'Ler o valor total a pagar, a taxa de juros e pedir ajuda a um familiar de confiança.',
        opcaoB: 'Assinar sem ler para receber rápido.',
        correta: 'A',
        explicacaoA: 'Revisar o contrato com calma e com alguém de confiança evita juros abusivos ou fraudes.',
        explicacaoB: 'Assinar contratos sem ler pode comprometer grande parte da sua renda mensal.'
      },
      {
        cenario: 'Qual o resumo do Tópico 7?',
        opcaoA: 'Empréstimo que pede dinheiro antes é golpe na certa.',
        opcaoB: 'Vale a pena pagar taxa antecipada se o juro for baixo.',
        correta: 'A',
        explicacaoA: 'Nenhuma instituição financeira séria exige pagamento prévio para liberar crédito.',
        explicacaoB: 'Juros baixos irreais são apenas a isca para convencer você a pagar a falsa taxa.'
      }
    ]
  },
  {
    id: 8,
    titulo: 'Falso Suporte Técnico e Acesso Remoto',
    comoFunciona:
      'O golpista liga fingindo ser do suporte do banco ou da operadora e convence você a instalar aplicativos de acesso remoto (como AnyDesk ou TeamViewer) para "atualizar a segurança", assumindo o controle do seu celular ou computador.',
    sinaisAlerta: [
      'Pedido por telefone para baixar aplicativo na loja (AnyDesk, TeamViewer, RustDesk).',
      'Pedido para informar um código de 9 dígitos que aparece na tela.',
      'Tela do seu celular começa a mexer sozinha ou fica preta.'
    ],
    dicaVovoTech: [
      'NUNCA instale aplicativos de controle remoto a pedido de ligações.',
      'Se a tela mexer sozinha ou escurecer, desligue o celular ou desconecte a internet na hora.',
      'Suporte técnico de banco não entra no seu celular à distância.'
    ],
    perguntas: [
      {
        cenario: 'O falso técnico do banco pede para você baixar o aplicativo "AnyDesk" na Play Store para "remover um vírus da sua conta".',
        opcaoA: 'Não baixo e desligo a ligação! Esse app dá controle total da minha tela ao golpista.',
        opcaoB: 'Baixo o aplicativo para ele limpar meu celular.',
        correta: 'A',
        explicacaoA: 'Desligar impede que o criminoso acesse seu aparelho à distância.',
        explicacaoB: 'O AnyDesk permite que o golpista mexa no seu celular de longe como se estivesse com o aparelho nas mãos.'
      },
      {
        cenario: 'Aparece uma janela grande no computador dizendo: "ALERTA DE VÍRUS! Ligue imediatamente para 0800-XXX para suporte Microsoft".',
        opcaoA: 'Fecho o navegador (ou reinicio o computador) e não ligo para o número.',
        opcaoB: 'Ligo para o 0800 da tela e deixo o técnico acessar meu PC.',
        correta: 'A',
        explicacaoA: 'Fechar o navegador elimina o falso alerta sem dar acesso a ninguém.',
        explicacaoB: 'Essa tela é apenas uma propaganda falsa feita para assustar e fazer você ligar para os golpistas.'
      },
      {
        cenario: 'Você percebe que a seta do mouse ou a tela do celular está se mexendo sozinha sem você tocar.',
        opcaoA: 'Desligo o Wi-Fi / dados móveis imediatamente ou desligo o aparelho.',
        opcaoB: 'Fico observando para ver o que vai acontecer.',
        correta: 'A',
        explicacaoA: 'Cortar a internet derruba imediatamente a conexão do invasor com o seu aparelho.',
        explicacaoB: 'Enquanto você observa, o invasor está abrindo seu aplicativo bancário e transferindo seu saldo.'
      },
      {
        cenario: 'Um suposto técnico da operadora de internet liga dizendo que precisa atualizar o roteador e pede para você instalar um app no celular.',
        opcaoA: 'Recuso na hora! Operadoras não pedem instalação de apps de controle remoto.',
        opcaoB: 'Instalo o aplicativo para melhorar o sinal.',
        correta: 'A',
        explicacaoA: 'Atualizações de rede são feitas pela própria operadora sem precisar controlar seu celular.',
        explicacaoB: 'Com esse aplicativo instalado, o golpista passa a enxergar todas as suas mensagens e senhas.'
      },
      {
        cenario: 'Por que os golpistas pedem para você abrir o app do banco logo após instalar o programa de acesso remoto?',
        opcaoA: 'Para capturar sua senha enquanto você digita e fazer transferências enquanto a tela fica escura.',
        opcaoB: 'Para testar se a internet está rápida.',
        correta: 'A',
        explicacaoA: 'Eles usam a função de escurecer a tela para movimentar sua conta sem você perceber.',
        explicacaoB: 'O único objetivo do acesso remoto é fazer você destravar o aplicativo do banco para eles assumirem o controle.'
      },
      {
        cenario: 'Se você precisa de ajuda para configurar algo no celular ou computador, a quem deve recorrer?',
        opcaoA: 'A um familiar de confiança ou assistência técnica presencial conhecida.',
        opcaoB: 'A estranhos que ligam oferecendo suporte gratuito.',
        correta: 'A',
        explicacaoA: 'Pedir ajuda presencial a pessoas conhecidas mantém seus dados protegidos.',
        explicacaoB: 'Suporte técnico verdadeiro nunca liga de surpresa pedindo acesso ao seu aparelho.'
      },
      {
        cenario: 'Chega um e-mail dizendo que seu antivírus venceu e foi cobrado R$ 490 no seu cartão, com um número para pedir reembolso.',
        opcaoA: 'Não ligo para o número do e-mail e confiro minha fatura real no app do banco.',
        opcaoB: 'Ligo desesperado para pedir o reembolso.',
        correta: 'A',
        explicacaoA: 'Conferir a fatura oficial mostra que nenhuma cobrança foi feita.',
        explicacaoB: 'Quando você liga pedindo reembolso, eles pedem acesso remoto ao computador para simular uma devolução e roubar sua conta.'
      },
      {
        cenario: 'Após desconectar a internet em uma tentativa de invasão remota, o que fazer em seguida?',
        opcaoA: 'Desinstalar o aplicativo suspeito, trocar as senhas bancárias de outro aparelho e avisar o banco.',
        opcaoB: 'Ligar a internet de volta e continuar usando normalmente.',
        correta: 'A',
        explicacaoA: 'Remover o app e alterar as senhas fecha completamente a porta de entrada do invasor.',
        explicacaoB: 'Se você apenas religar a internet sem remover o app, o golpista se reconecta na mesma hora.'
      },
      {
        cenario: 'O golpista diz que vai mandar um técnico na sua casa para trocar o modem e pede uma taxa em cartão.',
        opcaoA: 'Não pago nada! Técnicos oficiais não cobram visitas na maquininha.',
        opcaoB: 'Passo meu cartão na maquininha do técnico.',
        correta: 'A',
        explicacaoA: 'Qualquer cobrança eventual de operadora vem na fatura mensal, nunca em maquininha na porta.',
        explicacaoB: 'Essas maquininhas passam valores altos sem você perceber e ainda clonam seu cartão.'
      },
      {
        cenario: 'Qual a regra de ouro do Tópico 8?',
        opcaoA: 'Nunca dê acesso remoto da sua tela a desconhecidos.',
        opcaoB: 'Instalar qualquer app que um atendente pedir.',
        correta: 'A',
        explicacaoA: 'Manter o controle exclusivo da sua tela protege todos os seus aplicativos bancários.',
        explicacaoB: 'Instalar aplicativos a pedido de desconhecidos entrega seu celular inteiro aos criminosos.'
      }
    ]
  },
  {
    id: 9,
    titulo: 'Golpe do Presente ou Brinde de Aniversário',
    comoFunciona:
      'Um falso entregador vai até a sua casa no dia do seu aniversário (ou data especial) dizendo que há um presente (flores, cesta, perfume), mas cobra uma "taxa de entrega" na maquininha com visor quebrado ou valor adulterado.',
    sinaisAlerta: [
      'Entrega de "presente surpresa" exigindo pagamento de taxa na hora.',
      'Maquininha de cartão com o visor riscado, quebrado ou ilegível.',
      'Entregador pede para tirar uma foto sua (reconhecimento facial) para "confirmar o recebimento".'
    ],
    dicaVovoTech: [
      'Presente de verdade já vem pago por quem mandou — nunca pague taxa para receber.',
      'Nunca passe cartão em maquininha com visor quebrado ou onde não dê para ler o valor.',
      'Não deixe entregadores tirarem foto do seu rosto na portaria.'
    ],
    perguntas: [
      {
        cenario: 'No dia do seu aniversário, um motoboy toca a campainha com uma cesta de chocolates dizendo que você precisa pagar R$ 12,00 de frete no cartão.',
        opcaoA: 'Recuso o presente na hora! Presente não tem cobrança de frete para quem recebe.',
        opcaoB: 'Passo meu cartão de crédito para pagar os R$ 12,00.',
        correta: 'A',
        explicacaoA: 'Presentes sempre têm o frete pago por quem envia; recusar evita cair na maquininha adulterada.',
        explicacaoB: 'Na maquininha com visor danificado, os R$ 12,00 na verdade estão digitados como R$ 3.200,00.'
      },
      {
        cenario: 'O entregador insiste dizendo que quem mandou o presente pediu para cobrar a entrega no destino e mostra uma maquininha com a tela escura.',
        opcaoA: 'Jamais digito minha senha em maquininha onde não consigo ler o valor claramente.',
        opcaoB: 'Digito a senha mesmo sem enxergar o visor.',
        correta: 'A',
        explicacaoA: 'Só se deve digitar a senha quando o valor no visor estiver perfeitamente legível e correto.',
        explicacaoB: 'Os golpistas quebram ou escurecem o visor de propósito para esconder o valor milionário digitado.'
      },
      {
        cenario: 'O falso entregador diz: "O presente é grátis, mas preciso tirar uma selfie sua agora para dar baixa no aplicativo".',
        opcaoA: 'Não permito tirar foto do meu rosto! Golpistas usam essa selfie para validar empréstimos digitais.',
        opcaoB: 'Deixo tirar a foto para liberar o brinde.',
        correta: 'A',
        explicacaoA: 'Proteger sua biometria facial impede que abram contas bancárias ou peçam empréstimos usando seu rosto.',
        explicacaoB: 'Entregadores oficiais pedem apenas um código numérico ou assinatura simples, nunca uma selfie do seu rosto.'
      },
      {
        cenario: 'Você recebeu uma mensagem no WhatsApp: "Parabéns pelo seu aniversário! Você ganhou um brinde da O Boticário/Cacau Show, pague só o frete no link".',
        opcaoA: 'Não clico no link e não pago frete de brinde falso.',
        opcaoB: 'Clico e coloco os dados do meu cartão.',
        correta: 'A',
        explicacaoA: 'Ignorar links de brindes gratuitos protege os dados do seu cartão e seu dinheiro.',
        explicacaoB: 'Grandes marcas não distribuem brindes cobrando frete por links enviados no WhatsApp.'
      },
      {
        cenario: 'Como desativar o pagamento por aproximação do cartão (ou colocar limite baixo) para evitar golpes na maquininha?',
        opcaoA: 'Configurando no aplicativo do banco ou pedindo ajuda na agência.',
        opcaoB: 'Não tem como controlar o pagamento por aproximação.',
        correta: 'A',
        explicacaoA: 'Ajustar ou desativar a aproximação impede cobranças rápidas sem digitar senha.',
        explicacaoB: 'Todos os aplicativos bancários permitem desligar a aproximação ou exigir senha em qualquer valor.'
      },
      {
        cenario: 'O entregador pede seu cartão para ele mesmo inserir na maquininha.',
        opcaoA: 'Nunca entrego meu cartão na mão do entregador; eu mesmo insiro ou aproximo.',
        opcaoB: 'Entrego o cartão para ele passar.',
        correta: 'A',
        explicacaoA: 'Manter o cartão sempre na sua mão evita que ele seja trocado ou filmado.',
        explicacaoB: 'Golpistas são treinados para trocar seu cartão verdadeiro por um cartão falso idêntico em segundos.'
      },
      {
        cenario: 'Para evitar que estranhos saibam a data do seu aniversário na internet, o que fazer nas redes sociais?',
        opcaoA: 'Ocultar o dia e o mês de nascimento nas configurações de privacidade do Facebook/Instagram.',
        opcaoB: 'Deixar data de nascimento, endereço e telefone públicos.',
        correta: 'A',
        explicacaoA: 'Ocultar a data de aniversário impede que quadrilhas saibam o dia exato para enviar o falso presente.',
        explicacaoB: 'Criminosos pesquisam aniversariantes do dia nas redes sociais para escolher suas vítimas.'
      },
      {
        cenario: 'Chegou uma encomenda que você realmente comprou pela internet e já pagou no site, mas o entregador cobra uma taxa extra na porta.',
        opcaoA: 'Não pago nada na porta e abro reclamação no site oficial onde comprei.',
        opcaoB: 'Pago novamente na maquininha do entregador.',
        correta: 'A',
        explicacaoA: 'Compras já pagas no site nunca têm cobrança adicional na hora da entrega.',
        explicacaoB: 'Pagar na porta faz você cair em uma cobrança fraudulenta fora da plataforma de compra.'
      },
      {
        cenario: 'Se você mora em condomínio e não está esperando nenhuma entrega, qual a orientação para o porteiro?',
        opcaoA: 'Recusar qualquer entrega com cobrança na porta ou pedido de foto do morador.',
        opcaoB: 'Autorizar o porteiro a pagar com meu cartão.',
        correta: 'A',
        explicacaoA: 'Orientar a portaria impede que o falso entregador sequer tenha contato com você.',
        explicacaoB: 'Nunca deixe seu cartão ou senha com terceiros para pagar entregas inesperadas.'
      },
      {
        cenario: 'Qual lição fica do Tópico 9?',
        opcaoA: 'Presente surpresa que cobra taxa ou pede foto é golpe.',
        opcaoB: 'Sempre pagar pequenas taxas para não fazer desfeita.',
        correta: 'A',
        explicacaoA: 'Quem envia presente paga tudo antecipadamente; você nunca deve pagar para receber.',
        explicacaoB: 'Os golpistas contam exatamente com a educação da vítima para fazê-la passar o cartão.'
      }
    ]
  },
  {
    id: 10,
    titulo: 'Falso Perfil de Loja e Promoções Irreais na Internet',
    comoFunciona:
      'Anúncios patrocinados no Facebook, Instagram ou YouTube mostram produtos caros (remédios, celulares, eletrodomésticos, passagens) por preços muito baixos, cobram via Pix e nunca entregam.',
    sinaisAlerta: [
      'Preço muito abaixo do valor normal de mercado (ex: geladeira por R$ 299).',
      'Loja aceita pagamento apenas via Pix (sem opção de cartão de crédito).',
      'Comentários desativados na publicação ou perfil criado há poucos dias.'
    ],
    dicaVovoTech: [
      'Desconfie de promoções milagrosas em anúncios de redes sociais.',
      'Pesquise o nome da loja no site "Reclame Aqui" antes de comprar.',
      'Prefira comprar em sites grandes e conhecidos digitando você mesmo o endereço.'
    ],
    perguntas: [
      {
        cenario: 'Aparece um anúncio no Instagram de uma TV Smart de 50 polegadas por R$ 390,00 com pagamento exclusivo via Pix.',
        opcaoA: 'Não compro! Preço impossível e só Pix são sinais clássicos de loja falsa.',
        opcaoB: 'Compro na hora antes que acabe o estoque.',
        correta: 'A',
        explicacaoA: 'Preços muito abaixo do mercado e pagamento exclusivo via Pix são as marcas registradas de sites falsos.',
        explicacaoB: 'A loja não existe: após receber o Pix, o site sai do ar e nenhum produto é entregue.'
      },
      {
        cenario: 'Você entra em um site que parece ser das Lojas Americanas ou Magazine Luiza, mas o endereço lá em cima diz "magalu-ofertas-hoje.site".',
        opcaoA: 'Fecho o site imediatamente, pois o endereço oficial é magazineluiza.com.br.',
        opcaoB: 'Compro porque o logotipo e as cores são iguais.',
        correta: 'A',
        explicacaoA: 'Conferir a barra de endereço lá no topo mostra quando um site está imitando uma loja famosa.',
        explicacaoB: 'Copiar as cores e o logotipo de uma loja conhecida leva poucos minutos para um golpista.'
      },
      {
        cenario: 'Um anúncio mostra um artista famoso garantindo que um remédio natural "cura diabetes e pressão alta em 7 dias".',
        opcaoA: 'Não compro! Usam Inteligência Artificial para falsificar a voz de famosos vendendo produtos falsos.',
        opcaoB: 'Compro porque o artista apareceu falando no vídeo.',
        correta: 'A',
        explicacaoA: 'Desconfiar de curas milagrosas protege tanto o seu bolso quanto a sua saúde.',
        explicacaoB: 'Criminosos usam Inteligência Artificial (deepfake) para imitar o rosto e a voz de artistas sem autorização.'
      },
      {
        cenario: 'Qual site gratuito você pode usar para saber se uma loja online é confiável ou tem muitas reclamações de golpe?',
        opcaoA: 'Site Reclame Aqui (reclameaqui.com.br).',
        opcaoB: 'Os próprios comentários da página da loja.',
        correta: 'A',
        explicacaoA: 'O Reclame Aqui mostra a reputação real da empresa e se outros compradores receberam seus pedidos.',
        explicacaoB: 'Lojas falsas apagam todas as críticas e deixam apenas comentários elogiosos feitos pelos próprios golpistas.'
      },
      {
        cenario: 'Ao pagar uma compra online por Pix, o nome do recebedor aparece como "Intermediações Digitais Pay" ou uma pessoa física desconhecida.',
        opcaoA: 'Cancelo o Pix e desisto da compra.',
        opcaoB: 'Concluo o pagamento mesmo assim.',
        correta: 'A',
        explicacaoA: 'Desistir quando o nome do recebedor não bate com a loja evita perder o dinheiro do Pix.',
        explicacaoB: 'Lojas reais mostram o próprio nome empresarial ou razão social oficial na hora do pagamento.'
      },
      {
        cenario: 'Qual meio de pagamento oferece mais proteção caso uma loja online não entregue o produto?',
        opcaoA: 'Cartão de crédito (de preferência cartão virtual temporário), pois permite contestar a compra.',
        opcaoB: 'Depósito ou Pix para conta desconhecida.',
        correta: 'A',
        explicacaoA: 'No cartão de crédito é possível pedir o estorno da compra caso a loja aplique um golpe.',
        explicacaoB: 'O Pix vai direto para a conta do golpista, que saca o dinheiro em segundos e impede a devolução.'
      },
      {
        cenario: 'Uma suposta pousada ou agência de viagens no WhatsApp pede 50% de sinal via Pix para reservar um pacote muito barato.',
        opcaoA: 'Ligo no telefone fixo oficial do hotel (pesquisado no Google Maps) para confirmar se o WhatsApp é deles.',
        opcaoB: 'Transfiro o sinal sem confirmar.',
        correta: 'A',
        explicacaoA: 'Confirmar no telefone oficial do hotel garante que você não está falando com um perfil clonado.',
        explicacaoB: 'Golpistas criam contas falsas com fotos de hotéis e pousadas reais para roubar sinais de reserva.'
      },
      {
        cenario: 'Você recebeu um e-mail dizendo: "Sua compra de R$ 3.499 no Mercado Livre foi aprovada! Se não foi você, clique aqui para cancelar".',
        opcaoA: 'Não clico no link do e-mail e abro o aplicativo oficial do Mercado Livre para conferir.',
        opcaoB: 'Clico no link do e-mail e digito minha senha.',
        correta: 'A',
        explicacaoA: 'Conferir diretamente dentro do aplicativo oficial mostra que não há compra nenhuma.',
        explicacaoB: 'Esse link falso rouba seu login e senha para fazer compras reais usando sua conta.'
      },
      {
        cenario: 'Se você comprou em um site falso e pagou no cartão de crédito, o que fazer?',
        opcaoA: 'Ligar imediatamente para a operadora do cartão e pedir o cancelamento/contestação por fraude.',
        opcaoB: 'Pagar a fatura normalmente sem avisar o banco.',
        correta: 'A',
        explicacaoA: 'Avisar o banco imediatamente permite bloquear o cartão e contestar a cobrança fraudulenta.',
        explicacaoB: 'Se você não avisar o banco, além de pagar pelo golpe, os criminosos podem fazer novas compras no mesmo cartão.'
      },
      {
        cenario: 'Qual o lema final do Vovô Tech para compras na internet?',
        opcaoA: 'Quando a esmola é demais, o santo desconfia: pesquise antes de pagar!',
        opcaoB: 'Clicar em toda promoção que aparece no celular.',
        correta: 'A',
        explicacaoA: 'Pesquisar a reputação da loja e desconfiar de preços irreais mantém você sempre seguro na internet.',
        explicacaoB: 'Anúncios milagrosos são a principal porta de entrada para golpes virtuais.'
      }
    ]
  }
];