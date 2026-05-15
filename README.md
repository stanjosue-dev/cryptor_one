# 🔐 Cryptor_one

Outil web pour Chiffrer et déchiffrer des messages, basé sur le **chiffre de César**.

---

## Aperçu

![](preview.png)

Cryptor_one est une application front-end légère, sans dépendance ni serveur. Elle fonctionne entièrement dans le navigateur.

- Entrez un message
- Cliquez sur **Chiffrer** ou **Déchiffrer**
- Le résultat s'affiche instantanément

---

## Fonctionnement

Le projet utilise une variante du **chiffre de César** avec un décalage fixe de 3 positions sur un alphabet personnalisé :

```
Alphabet clair  :  abcdefghijklmnopqrstuvwxyz0123456789,'?
Alphabet chiffré:  defghijklmnopqrstuvwxyzabc3456789012,'?
```

Le chiffrement convertit chaque caractère du message vers son équivalent dans l'alphabet chiffré. Le déchiffrement effectue l'opération inverse.

> Les caractères en majuscules sont automatiquement convertis en minuscules avant traitement. Les caractères non présents dans l'alphabet (accents, symboles…) sont ignorés.

---

## Structure du projet

```
cryptor_one/
└── src/
    ├── index.html   # Structure de la page
    ├── style.css    # Mise en forme
    └── script.js    # Logique de chiffrement / déchiffrement
```

---

## Lancer le projet

Aucune installation requise. Il suffit d'ouvrir `src/index.html` dans un navigateur.


---

## Technologies

- HTML5
- CSS3
- JavaScript vanilla (aucune bibliothèque)

---

## Limitations connues

- Les accents (`é`, `à`, `ç`…) et caractères spéciaux hors alphabet ne sont pas chiffrés
- Le décalage est fixe — ce n'est pas un algorithme de chiffrement sécurisé

---

## Licence

Projet libre — usage d'abord fun.