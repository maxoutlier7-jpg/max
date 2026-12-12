# Modelo Comercial Premium para Barbearia Brasileira

Projeto em **React + TypeScript + Vite + Tailwind CSS v4**, pronto para personalizar para qualquer barbearia e publicar.

## Como rodar localmente

```bash
npm install
npm run dev
```

O servidor local abrirá em `http://localhost:3000`.

## Como gerar a versão de produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## Onde editar os dados da barbearia

Abra o arquivo **`src/config/barbershopConfig.ts`** para alterar em um único lugar:

- Nome da barbearia, cidade e textos principais
- Número de WhatsApp (`whatsappNumber`, formato `55 + DDD + número`)
- Planos **Bronze**, **Prata** e **Ouro** e serviços avulsos
- Fotos e descrições da galeria de cortes
- Equipe de barbeiros e mensagens individuais
- Horários de funcionamento, endereço e link do Google Maps
- Avaliações reais (vazio por padrão — adicione apenas depoimentos reais)
- `isDemoMode: false` para remover os avisos de dados demonstrativos ao publicar
