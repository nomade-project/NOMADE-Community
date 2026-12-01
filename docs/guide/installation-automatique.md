# Automatic first installation / Première installation automatique

**Experimental installer — fresh dedicated Debian 12/13 or Raspberry Pi OS 64-bit (ARM64/AMD64).** Use a community checkout that includes `install.sh`, not the existing RC.1 tag. Never run on an existing NOMADE installation or database host. Read the script before granting root privileges.

## English

On the fresh server, install Git if it is missing, clone the published version containing the installer, then run:

```bash
sudo bash install.sh
```

The interactive installer installs Node.js 24 if needed, npm, MariaDB, and Tailscale through signed APT repositories. It creates the dedicated service account, fresh keys, local database and schema, empty Markdown vault with the system guide, initial generation and systemd service. It checks HTTPS and that the public listener refuses the administration route. The private console is shared only inside your tailnet.

You must approve Tailscale enrollment in your own browser and enable HTTPS certificates if requested. Tailscale DNS names used for certificates appear in public certificate transparency logs. Connect your browser device to the same tailnet or follow the SSH launcher instructions in the [manual guide](installation.md). Open the private single-use NOMADE setup link printed in your own terminal, set your password, scan your TOTP QR code and enroll your passkey. Never share that link.

Public MCP exposure is **not enabled** by the installer. Assistant enrollment, publishing and backups remain separate owner decisions in the [manual guide](installation.md) and [AI connection guide](connecter-une-ia.md). Certificate renewal is not automated by this candidate: renew before expiry and restart the service after replacing its certificate. No subscription or external account other than your chosen Tailscale account is needed for this installation route.

If the installer stops, keep the output (redact authorization/setup links and secrets) and do not delete or overwrite data. The installer refuses existing NOMADE paths and database hosts. It does not offer automatic rollback or repair of a partial installation.

## Français

**Installateur expérimental pour une machine dédiée et vierge.** Il faut une version communautaire contenant `install.sh` (le tag RC.1 ne le contient pas). Lisez le script avant de lui donner les droits administrateur.

```bash
sudo bash install.sh
```

L'installateur prépare Node.js 24 si nécessaire, npm, MariaDB et Tailscale via des dépôts APT signés. Il crée le compte de service, les clés, la base locale, le coffre Markdown vierge avec le guide système, la première génération et le service systemd. Il vérifie HTTPS et l'isolation de la console, puis active l'accès privé à la console sur le tailnet.

Vous devez autoriser votre machine dans Tailscale et activer les certificats HTTPS si demandé. Les noms DNS des certificats sont publics dans les journaux de transparence. Sur votre poste client, rejoignez le même tailnet ou suivez le lanceur SSH du [guide manuel](installation.md). Ouvrez le lien privé à usage unique imprimé dans votre terminal pour choisir votre mot de passe, scanner le QR TOTP et enregistrer votre passkey. Ne partagez jamais ce lien.

L'exposition publique MCP est désactivée par défaut. Les connexions IA, la publication et les sauvegardes restent des choix séparés du propriétaire. Le renouvellement du certificat n'est pas automatisé à ce stade. Aucun abonnement supplémentaire n'est requis pour ce parcours.

En cas d'arrêt, conservez le diagnostic sans divulguer les liens d'autorisation ni les secrets. Ne supprimez pas de données. Une reprise après installation partielle n'est pas automatique.
