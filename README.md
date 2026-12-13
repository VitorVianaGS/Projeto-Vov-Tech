# Vovô Tech — Escudo Contra Golpes Digitais

Aplicação web educativa desenvolvida em **React**, **TypeScript** e **Vite** como parte da **Atividade Extensionista II (UNINTER)**, voltada à inclusão digital e à prevenção contra fraudes virtuais para pessoas idosas.

## Sobre o projeto
O portal reúne **10 tópicos** sobre golpes recorrentes (falso parente no WhatsApp, falsa central 0800, links/INSS, devolução de Pix, boletos falsos, falso motoboy, empréstimo consignado, acesso remoto, presente/brinde e lojas falsas), cada um com:
- Explicação de como o golpe funciona, sinais de alerta e dicas práticas
- Quiz interativo com **100 cenários** (10 por tópico) e explicações específicas para respostas corretas e incorretas
- Feedback sonoro via Web Audio API e comemoração visual (confetes + fanfarra) ao fechar 10/10 em um módulo
- Barra de acessibilidade com ajuste de fonte (`A+` / `A-`), alto contraste e leitura por voz (`speechSynthesis`)
- Formulário embutido do **Google Forms** integrado ao **Google Sheets** para registro de participação (com *Timestamp*), reposicionado automaticamente para o final em telas menores

## Alinhamento acadêmico (UNINTER)
- **Modalidade:** Projeto de extensão
- **ODS relacionados:** ODS 4 (Educação de Qualidade), ODS 10 (Redução das Desigualdades) e ODS 16 (Paz, Justiça e Instituições Eficazes)

## Como rodar localmente
```bash
npm install
npm run dev
