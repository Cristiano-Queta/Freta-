# FRETA
Plataforma de contratação e gestão de transporte de mercadorias em Angola.

## Stack
- React 19, TypeScript, Vite, Tailwind CSS
- Firebase Authentication e Cloud Firestore
- OpenStreetMap para mapa de referência

## Configuração
1. Crie um projecto Firebase e uma aplicação Web.
2. Active Email/Password em Authentication.
3. Crie Firestore Database.
4. Copie .env.example para .env.local e preencha as variáveis VITE_FIREBASE_*.
5. Publique firestore.rules no Firebase.
6. npm install; npm run dev.

## Funcionalidades nesta versão
- Registo e login por email/palavra-passe.
- Perfis de cliente, transportador e motorista no registo.
- Publicação de pedidos de frete.
- Sincronização em tempo real da lista de pedidos e veículos através de Firestore.
- Aceitação de carga e progressão de viagem.
- Registo de frota e mapa de referência OSM.

## Limitações antes de produção
- Papel administrativo deve ser atribuído por custom claims, nunca pelo formulário público.
- A transição de estados deve ser movida para Cloud Functions/servidor com transações para impedir corridas na aceitação.
- Filtros de leitura Firestore precisam ser implementados com queries compatíveis com as regras; Firestore rules não são filtros.
- GPS real requer app/dispositivo, consentimento, serviço de localização e regras de retenção.
- Pagamentos, subscrições, verificação documental, notificações push, chat, roteamento de camiões e integrações oficiais ainda não estão integrados.
- Nunca coloque chaves privadas no frontend.
