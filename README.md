# Linux CLI Trainer

A beginner-friendly Linux terminal training simulator built with Next.js, TypeScript, React, and Tailwind CSS.

## Run locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open http://localhost:3000 in your browser.

## What is implemented

- Terminal-like UI with command input, history, arrow navigation, and Tab autocomplete
- Virtual Linux filesystem with folders, files, hidden files, and path resolution
- Supported commands: `pwd`, `ls`, `cd`, `mkdir`, `rmdir`, `touch`, `cp`, `mv`, `rm`, `cat`, `less`, `head`, `tail`, `echo`, `clear`, `history`, `which`, `find`, `grep`, `sort`, `uniq`, `wc`, `cut`, `tr`, `whoami`, `id`, `groups`, `chmod`, `chown`, `sudo`, `ps`, `top`, `kill`, `killall`, `uname`, `df`, `du`, `free`, `uptime`, `systemctl`, `service`, `ping`, `curl`, `wget`, `ip`, `ss`, `netstat`, `nslookup`, `dig`, `ssh`, `journalctl`, `docker`, `tar`, `zip`, `unzip`, `apt`
- Mission system with guided steps, hints, solution explanation, and progress tracking
- Multilingual interface with English, Ukrainian, Polish, and Russian
- Local storage persistence for language and mission progress

## Next steps

- Add more missions and deeper practice challenges
- Expand the virtual filesystem and command behavior
- Add sandbox mode with free-form environment access
- Improve translations and support additional educational content
