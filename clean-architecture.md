src/app/
├── core/                       # Configuration globale, interceptors, guards, tokens
├── shared/                     # Composants UI génériques, pipes, utilitaires sans logique métier
└── features/
    └── orders/                 # Exemple d'un domaine métier (Commandes)
        ├── domain/             # 1. Cœur métier pur (Zéro import Angular, uniquement du TypeScript)
        │   ├── models/         # Entités et Value Objects (ex: order.model.ts)
        │   ├── repositories/   # Interfaces / Contrats (ex: order.repository.ts)
        │   └── use-cases/      # Logique applicative (ex: create-order.usecase.ts)
        │
        ├── data/               # 2. Implémentation technique & accès aux données
        │   ├── dtos/           # Modèles reçus de l'API (ex: order.dto.ts)
        │   ├── mappers/        # Conversion DTO <-> Modèle de domaine (ex: order.mapper.ts)
        │   └── repositories/   # Implémentation concrète avec HttpClient (ex: order-http.repository.ts)
        │
        └── presentation/       # 3. Interface utilisateur (Spécifique à Angular)
            ├── components/     # Composants "dumb" (affichage pur via Signals/Inputs)
            ├── pages/          # Composants "smart" (orchestration, appel aux Use Cases)
            └── order.routes.ts # Routage et liaison des dépendances (DI)
