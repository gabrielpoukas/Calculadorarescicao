# 💰 Calculadora Rápida de Rescisão CLT (Mobile First)

Uma ferramenta web simples e funcional, desenvolvida para simular o cálculo de verbas rescisórias conforme a Consolidação das Leis do Trabalho (CLT) no Brasil. O projeto foi construído com foco total na experiência mobile (Mobile First), garantindo usabilidade em qualquer dispositivo.

## 🌟 Destaques do Projeto

* **Design Mobile First:** Priorização da usabilidade e do layout para telas pequenas.
* **Lógica da CLT:** Implementação das regras básicas para cálculo de Saldo de Salário, 13º e Férias Proporcionais.
* **Funcionalidade Condicional (JS):** Exibição dinâmica de campos (ex: Aviso Prévio e Férias Vencidas) baseada no **Motivo da Rescisão**.
* **Aviso Prévio Proporcional:** Cálculo da proporcionalidade do Aviso Prévio (Lei 12.506/2011) para o caso de Dispensa sem Justa Causa.

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando as três bases do desenvolvimento Front-End:

| Tecnologia | Descrição |
| :--- | :--- |
| **HTML5** | Estruturação semântica do formulário e conteúdo. |
| **CSS3** | Estilização moderna, responsiva (`@media queries`) e a metodologia Mobile First. |
| **JavaScript (Puro)** | Motor de cálculo, lógica condicional e manipulação do DOM. |


## 💡 Funcionalidades Atuais

O site de simulação atualmente calcula:

* **Saldo de Salário** (Dias trabalhados no mês da saída).
* **13º Salário Proporcional** (A contagem de avos).
* **Férias Proporcionais + 1/3** (A contagem de avos).
* **Aviso Prévio Indenizado** e **Multa de 40% (Simulação)** no caso de Dispensa Sem Justa Causa.
* **Férias Vencidas + 1/3** (Se selecionado).

> **Aviso:** O cálculo é uma **simulação** simplificada. Descontos obrigatórios complexos como INSS e IRRF (que dependem de tabelas governamentais dinâmicas) foram omitidos para fins de escopo do projeto Front-End e simplificação.

## ⚙️ Próximos Passos (Para Expansão)

Se o projeto for continuado, as próximas implementações incluiriam:

1.  **Cálculo de Descontos:** Implementar a lógica de cálculo do INSS e IRRF baseada nas tabelas atuais.
2.
