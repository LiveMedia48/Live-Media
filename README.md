# Live-Media
Whatsapp bot using Node.js and Baileys

## Clone with Live Media banner

To show the Live Media banner first and then Git's real clone progress, run:

```bash
curl -fsSL https://raw.githubusercontent.com/LiveMedia48/LiveMedia48-Template/main/clone-live-media.sh | bash -s -- https://github.com/LiveMedia48/REPOSITORY.git
```

Replace `REPOSITORY` with this project's name. Works in Kali Linux and Termux. This one-shot command does not install anything or change shell/system settings; it runs only the requested clone.

## LiveMedia48 clone banner (optional)

To enable the Kali-style FIGlet banner when cloning repositories owned by LiveMedia48, run this from the cloned repository in Zsh:

```bash
bash install.sh
source ~/.zshrc
```

Then use the normal Git command:

```bash
git clone https://github.com/LiveMedia48/Free-Ai-Toolkit.git
```

The banner appears only for GitHub clone URLs under the `LiveMedia48` account. Other Git commands and other repositories run normally. The installer adds a user-level Zsh configuration and stores its files under `~/.local/share/livemedia48-clone-banner`. The FIGlet Standard font is bundled; no `figlet` package is required. This is optional. To uninstall, remove the marked block from `~/.zshrc` and delete that data directory.
