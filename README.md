# 🧩 SafeDocs – Architecture Microservices avec Supabase

Deuxième version du projet SafeDocs, réalisée dans le cadre du TP "Conception, Déploiement et Sécurisation d'Architectures Web Modernes".  
Cette version repose sur une architecture **microservices** pour améliorer la modularité, la scalabilité et la sécurité.

## 📌 Objectif

Transformer l’application client-serveur en une architecture microservices composée de services indépendants, chacun responsable d’une tâche spécifique.

## 🧱 Technologies utilisées

- **Services** : Node.js (Express)  
- **Backend** : Supabase (Auth, Database, Storage)  
- **Sécurité** : JWT, HTTPS, Reverse Proxy  
- **Outils** : Docker, Docker Compose, Postman, Wireshark, Nginx

## 🧩 Architecture des services

- `auth-service` : gère l’inscription, la connexion et la vérification des tokens via Supabase Auth  
- `file-service` : gère l’upload, la récupération et la suppression des fichiers via Supabase Storage  
- `api-gateway` : point d’entrée unique, redirige les requêtes vers les services internes  
- `nginx` : reverse proxy avec HTTPS

## ⚙️ Installation

### 1. Cloner le projet

```bash
git clone https://github.com/ferd203/SafeDocs-MS.git
cd SafeDocs-MS


2. Configurer les variables d’environnement
Crée un fichier .env dans chaque service avec :
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=your-jwt-secret


3. Lancer les services
docker-compose up --build


🔐 Sécurité
- ✅ Authentification par JWT
- ✅ Communication sécurisée via HTTPS (Nginx + certificat auto-signé)
- ✅ Tests d’intrusion entre services avec Wireshark
- ✅ Analyse des endpoints avec Postman et OWASP ZAP
📂 Structure du projet
SafeDocs-MS/
├── auth-service/
│   ├── src/
│   └── .env
├── file-service/
│   ├── src/
│   └── .env
├── api-gateway/
│   ├── src/
│   └── .env
├── nginx/
│   └── nginx.conf
├── docker-compose.yml
├── .gitignore
└── README.md


📸 Aperçu
- Connexion via JWT
- Upload et consultation sécurisée des fichiers
- API centralisée via le gateway
📜 Licence
Projet pédagogique réalisé dans le cadre d’un TP universitaire.
© 2025 – Ferdinand
