# Publier les modifications sur GitHub depuis Visual Studio Code

Le projet local est dans `C:\Users\ADMIN\Desktop\novastack-quote-studio`. Le dépôt distant est [leonardo42006/Novatest-bj](https://github.com/leonardo42006/Novatest-bj), branche `main`.

## Prérequis : installer Git

Si le terminal affiche que `git` n’est pas reconnu, installe Git pour Windows depuis la [page officielle](https://git-scm.com/install/windows). Pendant l’installation, garde l’option qui permet d’utiliser Git depuis la ligne de commande et les logiciels tiers. Ferme puis rouvre VS Code et vérifie dans un nouveau terminal :

```powershell
git --version
```
## À faire une seule fois avant de commencer à modifier le projet

Le projet a été envoyé sur GitHub avant que le dossier local ait son historique Git. Il faut donc rattacher le dossier local à la branche déjà publiée.

1. Dans VS Code, choisis **Fichier → Ouvrir le dossier…** puis ouvre `C:\Users\ADMIN\Desktop\novastack-quote-studio`.
2. Ouvre **Terminal → Nouveau terminal**.
3. Si GitHub demande une connexion, connecte-toi à GitHub depuis VS Code et termine l’autorisation dans le navigateur.
4. Vérifie que le terminal se trouve dans le dossier du projet, puis lance ces commandes une par une :

```powershell
git fetch origin main
git reset --hard origin/main
git branch --set-upstream-to=origin/main main
```

Cette synchronisation initiale remplace l’index Git local incomplet par la version déjà publiée sur GitHub. Fais-la avant toute nouvelle modification locale. Elle ne supprime pas `.env` : ce fichier est exclu par `.gitignore`.

Vérifie ensuite avec :

```powershell
git status --short --branch
```

Le résultat attendu indique la branche `main` synchronisée avec `origin/main`, sans liste de fichiers modifiés (le fichier de procédure peut apparaître comme nouveau jusqu’à son premier commit).

## Pour publier les changements ensuite

1. Dans **Contrôle de code source** (icône branche dans la barre latérale), relis la liste sous **Modifications**.
2. Clique sur `+` à côté des fichiers à publier. Le `+` à côté de **Modifications** ajoute tous les fichiers affichés.
3. Saisis un message court, par exemple `Ajuste la page contact`.
4. Clique sur **Valider** (*Commit*).
5. Clique sur **Synchroniser les modifications** (*Sync Changes*) ou choisis **… → Push**.
6. Vérifie sur GitHub que le commit apparaît sur `main`.

Tu peux aussi publier depuis le terminal intégré (**Terminal → Nouveau terminal**) :

```powershell
git status
git add -A
git status
git commit -m "Décris le changement"
git push origin main
```

Le premier `git status` montre les changements; le second permet de contrôler les fichiers qui seront commités. N’ajoute jamais `.env` : il peut contenir des clés ou d’autres secrets et il est ignoré par `.gitignore`.

## Si Git affiche une erreur

- **Authentification** : termine la connexion GitHub dans VS Code ou la fenêtre du navigateur, puis relance la commande.
- **Conflit ou branche distante en avance** : n’utilise pas *Force Push*. Arrête-toi et synchronise d’abord les changements distants.
- **Nom ou adresse e-mail manquants** : configure-les pour ce dépôt avec les commandes ci-dessous, en utilisant ton nom et l’adresse associée à ton compte GitHub :

```powershell
git config user.name "Ton nom GitHub"
git config user.email "Ton adresse e-mail GitHub"
```

Les commits poussés sur `main` peuvent aussi être repris par Lovable. Évite le *force push*, le rebase d’anciens commits publiés et toute réécriture de l’historique.

