# The Shadow Dungeons — Community Server

**Online server:** 1.0 (build 30483)  
**Game client:** 2.0 (build 30543)  
**Remote access client:** 1.0 (build 2045)

Python 3.9+ recommended. The server uses only the Python standard library.

## Start locally
Run:
`python shadow_dungeons_server.py`

Choose **1 - Start server**. For same-computer play, use `http://127.0.0.1:8765` in the game.
The new game client stores its own local data under `~/.shadow-dungeons/`. It does not import the old DUNGEONFALL client database.

## Online PvP
Configure the game to use a compatible The Shadow Dungeons server, then choose **Player vs Player → Online PvP**. Create a lobby and share its short lobby ID. The other player joins by ID. Matches are server-authoritative turn-based duels: the server checks turns and computes damage.

Lobbies are in memory and are removed when the server stops. They are not persistent and are currently limited to two players per match.

## Local network PvP
In the game, select **Player vs Player → Local network PvP → Host a lobby on this computer**. The client starts the companion server module on port 8765, and shows a LAN URL to share with the opponent. The other player selects **Join a host by local IP/URL** and enters that URL. The file `shadow_dungeons_server.py` must be in the same folder as the client for host mode. Allow the game through the host computer's private-network firewall if prompted. Only use local HTTP on a trusted private LAN. Do not forward this port to the internet.

## Server passwords and HTTPS
If a server password is configured, clients send it in the `X-Server-Password` header. HTTPS uses normal certificate verification in the Python client. Configure a valid certificate and key under Server options → Security before enabling HTTPS.

For remote administration, enable **Server options → Server Remote Access**, set a password, and configure HTTPS. Start `python shadow_dungeons_remote.py`, enter the server URL, username `Admin`, and the password. Remote administration refuses non-HTTPS URLs except loopback testing. The default administrator password is `admin`; change it before enabling remote access. The stored default is a salted PBKDF2 hash, and administrator tools never display passwords.

The live server console supports `Lock`, which pauses console commands until the `Admin` account authenticates. A configurable inactivity timeout is not yet implemented. Remote commands currently include `help`, `status`, `uploads`, `deletion_requests`, `approve ID`, `reject ID`, and `logout`. Remote `Stop`, user/permission management (`perms`), password-reset workflows, and remote control locking are roadmap items, not implemented in this build.

## Deletion requests
Client requests to delete an upload are queued for operator review and do not delete the upload immediately. In the server console, open **Server options → Data management** and type `requests` to review requests. Approving a request deletes the upload from the active database; it does not automatically erase independent backups.

## Security notes
- Never expose an HTTP server to the public internet. Use HTTPS and network protections.
- Remote administration requires HTTPS for non-loopback addresses.
- Passwords are not stored or displayed in plaintext when set through the remote-access password menu.
- PvP damage is computed by the server and the server validates turn ownership. This is basic anti-cheat, not a guarantee against all abuse.
- The game does not use `eval`, `exec`, or execute server-supplied Python code.
- This is an early reference implementation. The remote console is not yet a full shell and intentionally does not execute arbitrary OS commands.
- Online PvP lobbies are memory-only and reset when the server stops.
- Update checking currently displays that no release metadata URL is configured; it does not download or install updates automatically.
