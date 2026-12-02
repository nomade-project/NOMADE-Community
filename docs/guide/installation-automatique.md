# Automatic first installation / Première installation automatique

**Experimental — dedicated fresh Debian 12/13 or Raspberry Pi OS 64-bit (ARM64/AMD64).** Do not run on an existing installation or database host. Use a published community commit containing the installer (not RC.1).

## English

### Recommended: universal SSH installation

Connect to your own server using any SSH client. Your server address and Linux username depend on your network and are not NOMADE settings. Run the following **on the Linux server** (use an exact published installer commit for qualification):

```bash
sudo apt-get update && sudo apt-get install -y git
git clone --branch test/native-installer https://github.com/nomade-project/NOMADE-Community.git
cd NOMADE-Community
bash -n install.sh
less install.sh
sudo bash install.sh
```

Quit the script viewer with q before running the last command. The installer provisions Node.js/npm, MariaDB, Tailscale, HTTPS, local configuration, a fresh Markdown vault and systemd service. It never enables public Funnel by default.

Follow Tailscale's browser or QR instructions. New and existing accounts are supported; use the same account throughout, preferably a private browser window if account sessions conflict. Enable MagicDNS and HTTPS Certificates when prompted. These external account and certificate consents cannot be automated by NOMADE.

After server health checks, prepare the device you will use to browse NOMADE: join the same Tailscale network on your computer or phone ([official downloads](https://tailscale.com/download)). Then press Enter in SSH to create your short-lived private setup link. Open it on the connected device to set your owner password, TOTP and passkey. Never share that link.

An ordinary SSH session on a headless server cannot open a browser on the remote computer by itself. If you do not want Tailscale on your browser device, use the optional SSH launcher in the [manual guide](installation.md); it needs Node.js and OpenSSH on that device and preserves HTTPS hostname validation. An experimental Windows-driven installation client is also available at `scripts/nomade-install-windows.ps1`, but is not required for the universal SSH route.

## Français

### Parcours recommandé : installation SSH universelle

Connectez-vous à votre propre serveur avec le client SSH de votre choix. L'adresse locale et l'identifiant Linux sont propres à votre installation. Exécutez ces commandes **sur le serveur Linux** (en recette, utilisez le commit exact du candidat publié) :

```bash
sudo apt-get update && sudo apt-get install -y git
git clone --branch test/native-installer https://github.com/nomade-project/NOMADE-Community.git
cd NOMADE-Community
bash -n install.sh
less install.sh
sudo bash install.sh
```

Quittez la consultation du script avec q avant la dernière commande. L'installateur prépare Node.js/npm, MariaDB, Tailscale, HTTPS, les clés locales, le coffre Markdown vierge et le service systemd. Aucun Funnel public n'est activé automatiquement.

Suivez les instructions Tailscale dans le navigateur ou via le QR code. Vous pouvez créer un nouveau compte ou utiliser un compte existant. En cas de conflit de session, utilisez une fenêtre privée. Activez MagicDNS et les certificats HTTPS si demandé. NOMADE ne peut pas accepter ces autorisations externes à votre place.

Après les contrôles du serveur, préparez votre ordinateur ou téléphone : connectez Tailscale au même réseau privé ([téléchargements officiels](https://tailscale.com/download)). Appuyez ensuite sur Entrée dans SSH pour générer le lien propriétaire privé temporaire. Ouvrez ce lien depuis l'appareil connecté pour choisir votre mot de passe et configurer TOTP et passkey. Ne partagez jamais ce lien.

Une session SSH ordinaire ne peut pas lancer à elle seule le navigateur du poste distant. Si vous ne souhaitez pas Tailscale sur votre poste client, le lanceur SSH facultatif du [guide manuel](installation.md) utilise Node.js et OpenSSH côté client, en préservant la validation HTTPS. Le client Windows expérimental `scripts/nomade-install-windows.ps1` reste une alternative, jamais un prérequis.

## Limits / Limites

No automatic recovery after partial database or product initialization, no automated certificate renewal, no automatic public MCP exposure, assistant enrollment or backups. If a step fails, retain the redacted diagnostic; never erase data to bypass a refusal. The first-run dashboard must still be qualified on real client devices. / Pas de reprise automatique après création partielle de la base ou du produit, ni de renouvellement automatique du certificat. L'accès au dashboard reste à qualifier sur de vrais postes clients.
