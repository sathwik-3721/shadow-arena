# Product Requirements Document (PRD)

# Privacy-First Light Wars-Inspired Browser Game

**Working title:** Shadow Arena\
**Document type:** Product Requirements Document and AI Agent
Implementation Brief\
**Version:** 1.0\
**Status:** Ready for technical planning\
**Primary objective:** Build a browser-based multiplayer laser-tag game
inspired by the public gameplay concepts of Light Wars, without copying
its protected branding, artwork, code, or proprietary assets.

------------------------------------------------------------------------

## 1. Instructions for the AI implementation agent

Treat this document as the source of truth for product scope and
acceptance criteria.

Before writing code:

1. Inspect the existing repository, if one exists.
2. Identify the current framework, package manager, build commands,
    test commands, and deployment setup.
3. Report the current architecture and any constraints.
4. Convert this PRD into an implementation plan with small, testable
    tasks.
5. Identify decisions that need user approval. Do not silently make
    major product or privacy decisions.
6. Keep the implementation aligned with the privacy requirements in
    this document.

During implementation:

- Build in the phases defined in this document.
- Keep frontend, game simulation, networking, and signaling code
    separate.
- Use TypeScript with strict type checking where the existing project
    permits it.
- Prefer small modules with clear interfaces.
- Add tests with each feature. Do not postpone all tests until the
    end.
- Do not add accounts, analytics, advertising, telemetry, persistent
    server storage, or third-party tracking.
- Do not introduce a database or Redis.
- Do not add external SDKs that collect user or device information.
- Do not use Light Wars trademarks, logos, character designs, weapon
    art, maps, sounds, or other protected assets.
- Use original or properly licensed assets. Record asset sources and
    licenses.
- Do not claim that the product collects zero data unless the full
    hosting and network path has been checked.
- Do not store secrets in source control.
- Do not weaken privacy controls to make a feature easier to
    implement.

After each phase:

1. Run formatting, linting, type checks, unit tests, and relevant
    integration tests.
2. Report completed work and test results.
3. List known defects and unresolved risks.
4. Update the implementation plan.
5. Do not mark a requirement complete unless its acceptance criteria
    pass.

If an existing repository conflicts with this PRD, explain the conflict
and propose a safe migration. Do not overwrite unrelated work.

------------------------------------------------------------------------

## 2. Product overview

### 2.1 Product vision

Build a browser-based 3D laser-tag game. Players can open the website,
create a private room, share a short room code, and play with friends.

The application must not require registration or login. It must not
store user profiles, room history, or match results on an application
server.

The game should provide a simple multiplayer experience first. More
advanced weapons, solo play, cosmetics, and optional AR support can
follow after the core game works.

### 2.2 Product goals

1. Let players start a game without creating an account.
2. Support private multiplayer matches using temporary room codes.
3. Keep gameplay state in players' browsers wherever practical.
4. Use a minimal signaling service only to establish peer connections.
5. Avoid persistent server-side storage of personal data and gameplay
    data.
6. Provide a responsive experience on desktop and mobile browsers.
7. Provide clear privacy information and a way to clear local game
    data.
8. Build an architecture that can be tested and maintained by an AI
    coding agent.

### 2.3 Non-goals for the first release

The MVP will not include:

- User registration or login.
- Cloud player profiles.
- Persistent online leaderboards.
- Server-side match history.
- Social networks, chat accounts, or friend lists.
- Payments, subscriptions, or in-game purchases.
- Advertising.
- Analytics or tracking SDKs.
- Voice chat.
- Camera-based AR gameplay.
- Ranked competitive matchmaking.
- Dedicated authoritative game servers.
- Cross-device synchronization of local progression.

### 2.4 Product principles

- Privacy by default.
- No account required.
- Temporary rooms.
- Local-first preferences and progression.
- Minimal network services.
- Clear player consent.
- No hidden data collection.
- Simple, readable interface.
- Original visual identity and game assets.

------------------------------------------------------------------------

## 3. Reference gameplay and product interpretation

The reference experience is a laser-tag style game with private
multiplayer sessions, player or team combat, weapon selection, health,
eliminations, and match results. Some versions of the reference
experience also describe solo play, AI enemies, progression, and weapon
customization.

This PRD uses those broad gameplay concepts as inspiration. It does not
require a one-to-one copy of every feature. The web product must have
its own name, visual design, maps, weapon designs, sounds, and
implementation.

### 3.1 Core gameplay loop

1. A player opens the game.
2. The player creates a room or enters a room code.
3. Other players join the room.
4. Players select a team and loadout, where applicable.
5. The host starts the match.
6. Players move, aim, fire, reload, and take damage.
7. The game updates health, ammunition, eliminations, and score.
8. The match ends when its win condition is met or the timer expires.
9. The browser displays the results.
10. The room is destroyed. Results are discarded unless a player chooses
    to save them locally.

### 3.2 MVP game modes

#### Free For All

- Every player competes independently.
- Maximum of four players in the MVP.
- Each player has an individual score.
- The match ends when the configured score limit is reached, only one
    player remains, or the timer expires.
- The highest score wins. Use a documented tie-break rule.

#### Teams

- Two teams compete.
- Maximum of six players in the MVP.
- Maximum of three players per team.
- Teams are named Blue and Red in the initial release.
- The team with the highest score at the end wins.
- Team assignment can be automatic or host-controlled.

#### Solo mode

Solo mode is a post-MVP feature.

- One player fights locally simulated AI opponents.
- Enemy waves increase in difficulty.
- The browser calculates the score.
- Results can be saved only in local browser storage.
- No solo gameplay data is sent to the signaling service.

------------------------------------------------------------------------

## 4. Target users and use cases

### 4.1 Target users

- Friends who want to play a short private game.
- Users who do not want to create an account.
- Users who prefer not to upload personal information.
- Users who want a browser game that works on desktop and mobile.
- Casual players who want simple laser-tag combat.

### 4.2 Main use cases

**UC-01: Create a room**

A player opens the game, selects a mode, creates a room, and shares the
room code.

**UC-02: Join a room**

A player enters a room code, selects a temporary nickname, and joins the
room.

**UC-03: Configure a match**

Players select teams and weapons. The host starts the match.

**UC-04: Play a match**

Players move, aim, fire, reload, take damage, and earn points.

**UC-05: View results**

Players see the winner, rankings, and match statistics.

**UC-06: Play again**

Players can return to the same temporary lobby if the room is still
active, or create a new room.

**UC-07: Clear local data**

A player can remove locally stored settings, statistics, and
progression.

------------------------------------------------------------------------

## 5. Scope and release plan

### 5.1 MVP scope (P0)

The first usable release must include:

- Home screen.
- No-login entry.
- Temporary nickname.
- Create room.
- Join room by code.
- Private lobby.
- Free For All mode.
- Team mode.
- Basic 3D arena.
- Player movement and camera controls.
- Three weapons.
- Shooting and hit detection.
- Health and ammunition.
- Reload and weapon cooldowns.
- Score and kill feed.
- Match timer and end conditions.
- Results screen.
- WebRTC multiplayer connection.
- Temporary in-memory signaling rooms.
- Local settings.
- Privacy information page.
- Clear local data control.
- Automated privacy and lifecycle tests.

### 5.2 Post-MVP scope (P1)

- Solo mode with AI enemies.
- More weapons.
- Weapon skins.
- Player avatar customization.
- Local statistics.
- Local match history.
- Additional maps.
- Better hit effects and animations.
- Host reconnection and host migration, if feasible.

### 5.3 Later scope (P2)

- Optional WebXR or browser AR experiment.
- More game modes.
- Advanced weapon attachments.
- Additional arenas.
- Spectator mode.
- Accessibility improvements beyond the MVP baseline.

Do not start P1 or P2 work until the MVP acceptance criteria pass.

------------------------------------------------------------------------

## 6. Functional requirements

Priority definitions:

- **P0:** Required for MVP.
- **P1:** Required after MVP.
- **P2:** Future enhancement.

### FR-01: Home screen (P0)

The home screen must show:

- Play Multiplayer.
- Play Solo (show as unavailable or coming later until implemented).
- How to Play.
- Armory.
- Local Statistics.
- Privacy Information.
- Settings.

Requirements:

- No login or registration prompt.
- No forced nickname collection before the user chooses multiplayer.
- No tracking pixels or advertising scripts.
- Main actions must be usable with mouse, touch, and keyboard where
    applicable.

### FR-02: Create room (P0)

The host must be able to:

- Select Free For All or Teams.
- Create a room.
- Receive a random room code with at least four characters. Prefer six
    characters to reduce collisions.
- Copy and share the room code.
- See the number of connected players.
- See each player's temporary nickname.
- Start the match when the minimum player count is met.
- Close the room.

Room code requirements:

- Use a cryptographically secure random generator where available.
- Use an alphabet that avoids ambiguous characters such as O/0 and
    I/1.
- Check active in-memory rooms for collisions.
- Do not write room codes to persistent storage or logs.
- Do not use a room code as an authentication secret by itself. Apply
    room capacity checks and a temporary join mechanism.

### FR-03: Join room (P0)

A player must be able to:

- Enter a room code.
- Enter a temporary nickname.
- Join if the room exists and has capacity.
- See a clear error if the code is invalid, expired, or full.
- Leave the room.
- See the current player list.

Nickname rules:

- Nicknames are temporary.
- Set a reasonable maximum length, such as 16 characters.
- Remove control characters.
- Escape text before rendering.
- Do not use nicknames as stable player identifiers.
- Do not store nicknames on the server after the room ends.

### FR-04: Lobby (P0)

The lobby must show:

- Room code.
- Game mode.
- Connected players.
- Host indicator.
- Player readiness.
- Team selection for Teams mode.
- Weapon selection.
- Start button for the host.
- Leave room button.

Only the host can start or close the room.

The lobby must handle player joins and leaves without requiring a page
refresh.

### FR-05: Game modes (P0)

#### Free For All

- Support 2--4 players.
- Use individual scores.
- Track eliminations and deaths for the current match only.
- Use a configurable match duration and score limit.
- End the match when a win condition is reached.

#### Teams

- Support 2--6 players.
- Use two teams.
- Limit each team to three players.
- Track team score and individual statistics.
- End the match when the score limit or match timer is reached.

### FR-06: Player movement and camera (P0)

The MVP arena must support:

- First-person movement.
- Forward, backward, left, and right movement.
- Jumping only if it can be implemented without harming core
    stability.
- Mouse look on desktop.
- Touch look and movement controls on mobile.
- Collision with arena geometry.
- Configurable sensitivity.
- Pause or leave controls.

The game must not request camera or microphone permissions. The visual
game camera is a Three.js scene camera and is not a device camera.

### FR-07: Combat (P0)

The combat system must support:

- Aiming.
- Firing.
- Reloading.
- Ammunition limits.
- Weapon cooldown.
- Hit detection.
- Damage.
- Elimination.
- Respawn, if enabled by the selected mode.
- Visual and audio hit feedback.
- Kill feed.
- Match score updates.

Initial weapon configuration:

  Weapon            Base damage Fire style       Suggested role
  --------------- ------------- ---------------- ----------------
  Pistol                     25 Semi-automatic   Balanced
  Assault Rifle              20 Automatic        General use
  Sniper                     75 Single shot      High damage

These values are initial product settings. Keep them in a configuration
module. Do not scatter balance values across UI and networking code.

The game must define and test:

- Fire rate.
- Magazine size.
- Reload duration.
- Range or damage falloff, if used.
- Headshot rules, if used.
- Friendly-fire rules.
- Spawn protection.
- Respawn delay.
- Score awarded per elimination.

### FR-08: Hit validation and game authority (P0)

The MVP uses a host-authoritative model.

- The host browser is the temporary authority for match state.
- Clients send input or action requests.
- The host validates weapon cooldown, ammunition, player state, and
    hit calculations.
- The host broadcasts accepted state changes.
- Clients must not be allowed to directly set another player's health,
    score, or elimination count.
- The host must reject malformed, out-of-order, or impossible actions.
- The host must apply rate limits to gameplay messages.

This model reduces casual cheating but does not provide strong
competitive anti-cheat. A malicious host can manipulate the match. The
product must not claim that host-authoritative peer-to-peer gameplay is
cheat-proof.

### FR-09: Match HUD (P0)

The match interface must show:

- Health.
- Ammunition.
- Current weapon.
- Crosshair.
- Match timer.
- Player or team score.
- Remaining players, where relevant.
- Kill feed.
- Reload state.
- Pause and leave controls.

The HUD must adapt to mobile and desktop layouts.

### FR-10: Match results (P0)

At the end of a match, show:

- Winner or winning team.
- Final ranking.
- Eliminations.
- Deaths.
- Accuracy, if reliable shot counts are available.
- Damage dealt.
- Match duration.
- Play again.
- Return to home.

Results must remain in memory by default. The user may choose to save
them locally if local match history is implemented.

### FR-11: Armory (P0 basic, P1 advanced)

MVP:

- Show the three initial weapons.
- Show damage, fire style, magazine size, and reload time.
- Allow weapon selection before a match.

P1:

- Weapon skins.
- Attachments.
- Cosmetic previews.
- Local unlocks.

Do not add paid unlocks or account-based unlocks.

### FR-12: Local settings (P0)

Store selected settings locally:

- Sound on/off.
- Music on/off.
- Mouse sensitivity.
- Graphics quality.
- Control preferences.
- Selected weapon preference.
- Reduced motion preference.

Use browser-local storage. Do not send these settings to the signaling
service.

### FR-13: Local statistics and progression (P1)

If implemented, store only in the browser:

- Total matches.
- Wins.
- Eliminations.
- Deaths.
- Favorite weapon.
- Personal best score.
- Cosmetic selections.

Use IndexedDB for structured local records. Do not synchronize them to a
server.

### FR-14: Solo mode (P1)

Solo mode must run entirely in the browser.

- Spawn AI enemies in waves.
- Support multiple enemy types.
- Increase difficulty over time.
- Track local score.
- End when the player is eliminated or the mode's completion condition
    is met.
- Save statistics only when the player chooses to retain local
    progression.

------------------------------------------------------------------------

## 7. Privacy requirements and data handling

Privacy is a core product requirement. A feature that requires
persistent server-side user or match data is out of scope unless the
product owner approves a change to this PRD.

### 7.1 Data classification

  -------------------------------------------------------------------------
  Data              Purpose           Where it may      Persistent server
                                      exist             storage
  ----------------- ----------------- ----------------- -------------------
  Temporary         Lobby display     Active browser    Prohibited
  nickname                            and room memory

  Room code         Join a match      Browser and room  Prohibited
                                      memory

  Temporary player  Identify a        Browser and room  Prohibited
  ID                connection in one memory
                    room

  Player position   Gameplay          Browser peers     Prohibited

  Health            Gameplay          Browser peers     Prohibited

  Ammunition        Gameplay          Browser peers     Prohibited

  Score             Gameplay          Browser peers     Prohibited

  Match results     Results screen    Browser memory;   Prohibited
                                      optional local
                                      storage

  Preferences       User settings     Browser local     Prohibited
                                      storage

  Local statistics  Personal          Browser IndexedDB Prohibited
                    progression

  IP address        Network routing   May be visible to No
                                      network endpoints application-level
                                      and               retention
                                      infrastructure

  Email or phone    Not needed        Must not be       Prohibited
                                      requested

  Precise location  Not needed        Must not be       Prohibited
                                      requested

Camera or         Not needed        Must not be       Prohibited
  microphone data                     requested
  -------------------------------------------------------------------------

### 7.2 Server storage rules

The application backend must not use:

- PostgreSQL.
- MySQL.
- MongoDB.
- Redis.
- Persistent queues for player or match events.
- Object storage for gameplay data.
- Persistent server-side sessions.
- Database-backed analytics.
- Cloud event stores containing player activity.

Active room state must exist in process memory only.

A server restart must destroy all active rooms. This is an expected
privacy property, not a defect.

### 7.3 Logging rules

Application logs must not contain:

- Nicknames.
- Room codes.
- Player IDs.
- SDP payloads.
- ICE candidate payloads.
- Gameplay messages.
- Match results.
- Request bodies.
- Full IP addresses.

Operational logs may contain limited, non-identifying service health
information, such as startup success, shutdown, error category, and
aggregate connection counts. Avoid logging data that can identify a
player or reconstruct a match.

The implementation agent must inspect:

- Application logs.
- Reverse proxy logs.
- CDN logs.
- Hosting platform logs.
- WebSocket logs.
- TURN server logs.
- Error reporting services.

Disable unnecessary logs and configure the shortest practical retention.
If a provider cannot disable or suitably limit identifiable connection
logs, document this clearly and do not claim that the full system stores
no user data.

### 7.4 Third-party services

Do not add:

- Google Analytics.
- Mixpanel.
- Amplitude.
- Hotjar.
- Session replay.
- Advertising networks.
- Third-party crash reporting that captures player data.
- External chat or identity services.

Any proposed external service must be reviewed for data collection,
retention, location, and privacy terms before use.

### 7.5 Browser storage

Allowed local storage:

  Data                     Suggested storage
  ------------------------ ---------------------
  Simple preferences       localStorage
  Local statistics         IndexedDB
  Local match history      IndexedDB, optional
  Active room state        In-memory only
  Active peer connection   In-memory only
  Temporary join token     In-memory only

Requirements:

- Provide a **Clear all local data** action.
- Explain that clearing local data removes settings and local
    progression.
- Do not use browser fingerprinting.
- Do not create stable device IDs.
- Do not store active room credentials in localStorage.
- Do not store peer connection data after the match.

### 7.6 Privacy statement accuracy

The product may state:

- No account is required.
- The application does not maintain a user database.
- Match state is temporary.
- Local progression stays in the browser.
- The signaling service handles temporary connection setup.

The product must not state that no data is processed anywhere. Web
hosting, network providers, STUN, and TURN services may process
connection metadata, including IP addresses.

------------------------------------------------------------------------

## 8. Technical architecture

### 8.1 Recommended stack

  -----------------------------------------------------------------------
  Layer                   Technology              Responsibility
  ----------------------- ----------------------- -----------------------
  UI                      React                   Menus, lobby, settings,
                                                  results

  Language                TypeScript              Application and game
                                                  logic

  3D rendering            Three.js                Arena and game
                                                  rendering

  React integration       React Three Fiber       React-managed 3D scene

  Physics                 Rapier                  Collision and physics

  State                   Zustand                 Client-side UI and game
                                                  state

  Networking              WebRTC DataChannels     Peer-to-peer gameplay
                                                  messages

  Signaling               Node.js and WebSocket   Temporary room and
                                                  connection setup

  Local records           IndexedDB               Optional local
                                                  progression

  Static hosting          Static web host         Frontend delivery

Relay                   TURN server             Connectivity fallback
                                                  when direct peer
                                                  connection fails
  -----------------------------------------------------------------------

Use the existing repository's stack if it already has a suitable
architecture. Do not add libraries without a clear need.

### 8.2 High-level architecture

``` text
                    Browser A
        +--------------------------------+
        | React UI                       |
        | Three.js Game                  |
        | Local Game State               |
        | WebRTC Client                   |
        | Optional IndexedDB              |
        +---------------+----------------+
                        |
                        | Temporary signaling
                        |
        +---------------v----------------+
        | Signaling Service               |
        | WebSocket                       |
        | In-memory Room Registry         |
        | No database                     |
        +---------------+----------------+
                        |
                        | Temporary signaling
                        |
                    Browser B

After peer connections are established:

                    Browser A
                        |
                        | WebRTC DataChannel
                        |
                    Browser B
```

### 8.3 Signaling service responsibilities

The signaling service may:

- Create temporary rooms.
- Generate and validate room codes.
- Track active room membership in memory.
- Relay WebRTC offer and answer messages.
- Relay ICE candidate messages.
- Notify peers when a player joins or leaves.
- Enforce room capacity.
- Enforce temporary room expiration.
- Remove rooms after the room lifecycle ends.

The signaling service must not:

- Calculate persistent player profiles.
- Store match history.
- Store player statistics.
- Store weapon unlocks.
- Store room history.
- Persist active room state.
- Record gameplay payloads in logs.

### 8.4 WebRTC responsibilities

Use WebRTC DataChannels for gameplay messages after peers connect.

The implementation must:

- Use secure signaling over WSS in production.
- Handle direct connection failure.
- Support a TURN relay fallback.
- Use short-lived TURN credentials where supported.
- Close peer connections when the room ends.
- Handle player disconnects and timeouts.
- Avoid logging SDP and ICE payloads.
- Document the metadata visible to STUN and TURN providers.

### 8.5 Mesh versus host-authoritative design

For the MVP, use a host-authoritative peer-to-peer design.

- Each player has a peer connection to the host.
- The host maintains the temporary authoritative match state.
- Clients send player input and action requests to the host.
- The host validates and broadcasts accepted state updates.

For up to six players, this star topology is simpler than a full mesh.

Risks:

- The host can cheat.
- The host's connection is a dependency for the match.
- Host departure can end the match.
- Peer networking can fail on restrictive networks.

Host migration is not required for the MVP. If the host disconnects, end
the match, clear the room, and show a clear message.

### 8.6 Game state design

Keep a clear distinction between:

- Local input state.
- Render state.
- Temporary authoritative match state.
- Network messages.
- Local persistent preferences.

Do not serialize the entire rendering engine state. Define versioned,
typed network messages.

Suggested message categories:

- `room.join`
- `room.leave`
- `room.player_joined`
- `room.player_left`
- `room.ready`
- `room.start`
- `game.input`
- `game.fire`
- `game.reload`
- `game.state`
- `game.hit`
- `game.elimination`
- `game.score`
- `game.end`
- `connection.ping`
- `connection.error`

Every message must be validated for:

- Message type.
- Schema version.
- Payload size.
- Sender membership.
- Allowed state transition.
- Rate limit.
- Valid numeric ranges.

Do not accept a client message that directly assigns another player's
health or score.

------------------------------------------------------------------------

## 9. Room lifecycle

### 9.1 Room states

``` text
CREATED
   |
   v
WAITING
   |
   v
ACTIVE
   |
   v
FINISHED
   |
   v
DESTROYED
```

A room may also move from `WAITING` or `ACTIVE` to `DESTROYED` if the
host leaves or a required connection fails.

### 9.2 Lifecycle rules

  Event                Required action
  -------------------- ---------------------------------------------
  Host creates room    Allocate room in memory
  Player joins         Add temporary player state
  Player leaves        Remove temporary player state
  Player disconnects   Start short reconnect timeout
  Player reconnects    Restore temporary state only if still valid
  Host starts match    Change room to active
  Match ends           Calculate results in browser memory
  Host leaves          End room and notify players
  Room becomes empty   Destroy room
  Room expires         Destroy room
  Server restarts      All rooms disappear

### 9.3 Expiration

Set configurable values for:

- Waiting-room inactivity timeout.
- Active-room disconnect timeout.
- Reconnect grace period.
- Maximum match duration.

The exact values must be centralized in configuration and documented. Do
not keep expired rooms in memory.

------------------------------------------------------------------------

## 10. User interface and visual direction

### 10.1 Visual direction

Use a clean, dark sci-fi interface.

Suggested palette:

  Purpose                Color
  ---------------------- -----------
  Main background        `#090D18`
  Secondary background   `#111B2B`
  Primary accent         `#00C8FF`
  Secondary accent       `#536DFE`
  Team Red               `#FF4655`
  Team Blue              `#279BFF`
  Success                `#39D98A`
  Main text              `#F4F7FC`
  Secondary text         `#91A4BB`

Design rules:

- Keep screens clean and readable.
- Use strong text contrast.
- Use clear visual states for buttons.
- Keep animations short and purposeful.
- Provide reduced-motion settings.
- Use original game art and assets.
- Do not use Light Wars logos, images, maps, or other protected
    assets.
- Use responsive layouts for desktop, tablet, and mobile.

### 10.2 Required screens

1. Home.
2. Create room.
3. Join room.
4. Lobby.
5. Weapon selection.
6. Match HUD.
7. Pause menu.
8. Match results.
9. Armory.
10. Settings.
11. How to Play.
12. Privacy information.
13. Local statistics (P1).
14. Solo mode (P1).

### 10.3 Home screen

Display:

- Product logo and title.
- Play Multiplayer.
- Play Solo.
- Armory.
- How to Play.
- Settings.
- Privacy Information.

Do not show a login button.

### 10.4 Lobby screen

Display:

- Room code and copy action.
- Mode.
- Player list.
- Host label.
- Team assignment.
- Ready state.
- Weapon selection.
- Start button for host.
- Leave button.

### 10.5 Match HUD

Display:

- Health.
- Ammunition.
- Weapon.
- Crosshair.
- Timer.
- Score.
- Kill feed.
- Reload state.
- Leave or pause action.

On mobile, provide touch controls for movement, aiming, firing, and
reloading. Avoid controls that block the player's view.

### 10.6 Results screen

Display:

- Winner.
- Final score.
- Rankings.
- Eliminations.
- Deaths.
- Accuracy, if measured correctly.
- Damage dealt.
- Match duration.
- Play again.
- Return home.

------------------------------------------------------------------------

## 11. Non-functional requirements

  -----------------------------------------------------------------------
  Category                            Requirement
  ----------------------------------- -----------------------------------
  Privacy                             No persistent application-server
                                      user or match data

  Performance                         Target 60 FPS on supported desktop
                                      devices

  Mobile performance                  Provide lower graphics settings

  Multiplayer                         Support 2--6 players

  Latency                             Target under 100 ms for local
                                      gameplay message handling on a
                                      suitable network; measure real
                                      network latency separately

  Security                            Validate all incoming messages

  Availability                        Handle peer connection failure
                                      clearly

  Compatibility                       Current versions of Chrome, Edge,
                                      Firefox, and Safari where WebRTC
                                      and required graphics features are
                                      supported

  Responsive design                   Desktop, tablet, and mobile

  Accessibility                       Keyboard navigation, visible focus,
                                      readable contrast, reduced motion

  Storage                             Browser-local storage only for
                                      persistent user-controlled data

  Deployment                          No database dependency

Maintainability                     Typed modules, tests, and
                                      documented configuration
  -----------------------------------------------------------------------

Performance targets must be measured on defined test devices. Do not
report unmeasured performance as achieved.

------------------------------------------------------------------------

## 12. Security requirements

  -----------------------------------------------------------------------
  ID                                  Requirement
  ----------------------------------- -----------------------------------
  SEC-01                              No account registration

  SEC-02                              No personal information collection

  SEC-03                              No persistent server-side player
                                      identifiers

  SEC-04                              No persistent match records

  SEC-05                              No analytics or advertising SDKs

  SEC-06                              No camera or microphone permission
                                      request

  SEC-07                              HTTPS and WSS in production

  SEC-08                              Rate-limit room creation and join
                                      attempts

  SEC-09                              Validate room codes and room
                                      membership

  SEC-10                              Validate all WebSocket and WebRTC
                                      messages

  SEC-11                              Limit message size

  SEC-12                              Prevent arbitrary room access

  SEC-13                              Disable request-body and
                                      gameplay-payload logging

  SEC-14                              Do not retain full IP addresses in
                                      application logs

  SEC-15                              Provide local data deletion

  SEC-16                              Apply a Content Security Policy

  SEC-17                              Avoid unsafe HTML rendering

SEC-18                              Keep dependencies updated and scan
                                      for known vulnerabilities
  -----------------------------------------------------------------------

The AI agent must document any security requirement that cannot be
implemented in the current hosting environment.

------------------------------------------------------------------------

## 13. Error handling and user feedback

The application must handle:

- Invalid room code.
- Expired room.
- Full room.
- Duplicate nickname within a room.
- Host disconnect.
- Player disconnect.
- WebRTC connection failure.
- TURN connection failure.
- Unsupported browser.
- WebGL unavailable.
- Low device performance.
- Match state mismatch.
- Invalid network message.
- Room timeout.

Messages must be short and clear. Do not expose internal stack traces or
server details to players.

Example:

- "Room not found. Check the code and try again."
- "This room is full."
- "The host left. The match has ended."
- "Connection failed. Check your network and try again."
- "Your browser does not support the graphics features required by
    this game."

------------------------------------------------------------------------

## 14. Testing requirements

### 14.1 Unit tests

Test:

- Room code generation.
- Room capacity.
- Room state transitions.
- Nickname validation.
- Weapon configuration.
- Fire rate.
- Ammunition.
- Reload.
- Damage calculation.
- Elimination.
- Score calculation.
- Match end conditions.
- Network message schema validation.
- Local data clearing.

### 14.2 Integration tests

Test:

- Create and join room.
- Player join and leave.
- Host start.
- WebRTC signaling.
- Peer connection establishment.
- Gameplay message exchange.
- Host-authoritative hit validation.
- Match completion.
- Room destruction.
- Disconnect timeout.
- Server restart cleanup.

### 14.3 Browser tests

Test at minimum:

- Two desktop browsers.
- Four-player Free For All.
- Six-player Teams.
- Desktop and mobile layouts.
- Touch input.
- Keyboard input.
- Browser refresh during lobby.
- Browser close during match.
- Network interruption.
- Unsupported graphics environment.

Use browser automation where suitable. Do not use real user information
in test fixtures.

### 14.4 Privacy tests

These are release-blocking tests.

Verify that:

1. No database connection is present.
2. No Redis connection is present.
3. No persistent server-side session store is present.
4. Room data exists only in memory.
5. Room data disappears after room destruction.
6. A server restart removes all active rooms.
7. Application logs do not contain nicknames or room codes.
8. Logs do not contain SDP, ICE, or gameplay payloads.
9. No analytics scripts are loaded.
10. No advertising scripts are loaded.
11. No camera or microphone permission is requested.
12. Local data deletion clears all application-managed local records.
13. No local player data is sent to an external analytics endpoint.
14. Hosting and TURN log retention settings are documented.

The implementation agent must add automated tests for the checks that
can be tested in code. Infrastructure-only checks must be included in a
manual deployment checklist.

------------------------------------------------------------------------

## 15. Acceptance criteria

The MVP is accepted only when all P0 requirements pass.

### Product acceptance

- [ ] A player can open the game without an account.
- [ ] A player can create a room.
- [ ] A player can share a room code.
- [ ] Another player can join with the room code.
- [ ] The lobby shows current players.
- [ ] The host can start the match.
- [ ] Free For All supports up to four players.
- [ ] Teams supports up to six players.
- [ ] Players can move and aim.
- [ ] Players can fire and reload.
- [ ] Health and ammunition update correctly.
- [ ] The host validates damage and score.
- [ ] The kill feed updates.
- [ ] The match ends under the configured rules.
- [ ] The results screen shows correct results.
- [ ] Players can leave the match.

### Privacy acceptance

- [ ] No account system exists.
- [ ] No user database exists.
- [ ] No match-history database exists.
- [ ] No Redis or persistent cache stores room data.
- [ ] Room state exists only in memory.
- [ ] Rooms are destroyed after their lifecycle ends.
- [ ] Server restart clears all active rooms.
- [ ] Application logs do not contain player data or gameplay
    payloads.
- [ ] No analytics or advertising SDK is loaded.
- [ ] No camera or microphone permission is requested.
- [ ] Local data can be cleared.
- [ ] Hosting, CDN, STUN, and TURN data handling is documented.
- [ ] Privacy claims match the actual deployment configuration.

### Quality acceptance

- [ ] Type checks pass.
- [ ] Lint checks pass.
- [ ] Unit tests pass.
- [ ] Integration tests pass.
- [ ] Browser tests pass for supported test environments.
- [ ] No known critical or high-severity dependency vulnerability is
    left without an approved mitigation.
- [ ] The README explains local development and deployment.
- [ ] The privacy and architecture documentation is current.

------------------------------------------------------------------------

## 16. Risks and mitigations

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Direct WebRTC           Players cannot connect  Configure TURN fallback
  connection fails

  Host disconnects        Match ends              Show clear error; host
                                                  migration is later
                                                  scope

  Malicious host          Unfair match results    State the limitation;
                                                  use trusted private
                                                  rooms for MVP

  Client sends invalid    Incorrect game state    Validate every action
  events                                          on host

  Network latency         Delayed hit             Interpolation and
                          registration            latency handling

  Mobile GPU limits       Low frame rate          Graphics quality
                                                  settings

  Provider logs           Privacy exposure        Review and configure
  connection data                                 retention

  TURN provider sees      Privacy exposure        Self-host or review
  metadata                                        provider terms and logs

  Room code guessing      Unauthorized room join  Random codes, rate
                                                  limits, capacity
                                                  checks, temporary join
                                                  controls

Server memory leak      Service instability     Room expiry and
                                                  lifecycle tests
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 17. Deployment requirements

### 17.1 Frontend

- Deploy as a static web application where possible.
- Use HTTPS.
- Do not embed secrets in frontend code.
- Apply a suitable Content Security Policy.
- Avoid third-party scripts.
- Ensure the app works when optional local storage is unavailable.

### 17.2 Signaling service

- Use WSS.
- Keep room state in process memory.
- Do not attach a database.
- Do not attach Redis.
- Disable payload logging.
- Set room expiration.
- Set request and message size limits.
- Set connection and room rate limits.
- Document provider logging settings.
- Use short-lived TURN credentials if TURN is required.

### 17.3 Scaling limitation

An in-memory room registry is simple and privacy-aligned, but it limits
deployment options.

For the MVP:

- Run one signaling instance.
- Do not use sticky sessions as a substitute for shared room state.
- Do not add a shared persistent store.
- If the instance restarts, rooms end.

If multiple signaling instances are required later, design a
privacy-reviewed ephemeral coordination approach. Do not introduce Redis
or a database without explicit approval.

------------------------------------------------------------------------

## 18. Suggested repository structure

Adapt this structure to the existing repository. Do not force a rewrite
if the project already has a sound structure.

``` text
shadow-arena/
  apps/
    web/
      src/
        app/
        components/
        screens/
        game/
          engine/
          entities/
          weapons/
          physics/
          systems/
          modes/
          ui/
        networking/
          webrtc/
          messages/
          signaling-client/
        state/
        storage/
        styles/
        tests/
      public/
        assets/
    signaling/
      src/
        server/
        rooms/
        signaling/
        validation/
        config/
        tests/
  packages/
    shared/
      src/
        types/
        schemas/
        constants/
        game-rules/
  docs/
    architecture.md
    privacy-model.md
    threat-model.md
    deployment.md
    testing.md
  README.md
```

The shared package must contain message schemas and shared game
constants. It must not contain browser-only or server-only
implementation details.

------------------------------------------------------------------------

## 19. Implementation phases and exit gates

### Phase 0: Repository inspection and technical plan

Tasks:

- Inspect repository.
- Identify package manager and existing scripts.
- Identify current frontend and backend architecture.
- Identify existing assets and licenses.
- Confirm supported browsers.
- Propose module boundaries.
- Write architecture and privacy design.
- Create implementation tasks.

Exit gate:

- Product owner approves the technical plan.
- No unresolved privacy architecture blocker remains.

### Phase 1: UI shell and local game prototype

Tasks:

- Create home screen.
- Create settings.
- Create lobby UI with mock data.
- Build basic arena.
- Add player movement and camera.
- Add collision.
- Add weapon display.
- Add local shooting and hit detection.

Exit gate:

- A single player can enter the arena and complete a local test
    session.

### Phase 2: Combat and match rules

Tasks:

- Add weapon configuration.
- Add firing and reload.
- Add health and damage.
- Add elimination and respawn rules.
- Add score.
- Add timer.
- Add match end conditions.
- Add results screen.

Exit gate:

- Local combat works and has automated tests.

### Phase 3: Signaling and WebRTC

Tasks:

- Implement in-memory room registry.
- Implement room code creation.
- Implement join and leave.
- Implement WebSocket signaling.
- Implement WebRTC DataChannels.
- Add connection status.
- Add timeout and cleanup.
- Add TURN configuration support.

Exit gate:

- Two browsers can create and join a room and exchange test messages
    without persistent server storage.

### Phase 4: Multiplayer gameplay

Tasks:

- Implement host-authoritative game state.
- Add client input messages.
- Add host validation.
- Add state updates.
- Add Free For All.
- Add Teams.
- Add disconnect handling.
- Add results synchronization.

Exit gate:

- Four-player Free For All and six-player Teams pass the agreed test
    scenarios.

### Phase 5: Privacy verification and release hardening

Tasks:

- Review all storage paths.
- Review all logs.
- Review third-party requests.
- Review hosting and TURN configuration.
- Add automated privacy tests.
- Add local data deletion.
- Add privacy page.
- Run security and dependency checks.
- Write deployment instructions.

Exit gate:

- All P0 acceptance criteria pass.
- Privacy review is complete.
- No unresolved critical privacy or security issue remains.

### Phase 6: Post-MVP

Tasks:

- Add solo mode.
- Add AI enemies.
- Add local progression.
- Add cosmetics.
- Add more maps and weapons.
- Evaluate optional AR support.

Do not begin this phase before MVP acceptance.

------------------------------------------------------------------------

## 20. Decisions that require product owner approval

The AI agent must not silently decide these items if the repository does
not already answer them.

1. **Game camera:** First-person is the proposed MVP view.
2. **Match duration:** Propose a default duration and make it
    configurable.
3. **Score limit:** Propose a default score limit and make it
    configurable.
4. **Respawn:** Decide whether Free For All and Teams use respawn.
5. **Friendly fire:** Default to disabled unless the product owner
    chooses otherwise.
6. **Minimum players:** Proposed minimum is two for multiplayer.
7. **TURN hosting:** Decide between self-hosted TURN and a reviewed
    provider.
8. **Host departure:** MVP ends the match if the host leaves.
9. **Local match history:** Optional and disabled unless the user
    chooses to save it.
10. **Asset source:** Use original or properly licensed assets only.

The agent may propose defaults with reasons. It must identify
assumptions in its implementation report.

------------------------------------------------------------------------

## 21. Definition of done

A feature is done only when:

- It meets the relevant functional requirements.
- Its UI handles loading, success, and error states.
- Its inputs are validated.
- It does not violate the privacy requirements.
- Tests cover normal and failure paths.
- Type checks and lint checks pass.
- Documentation is updated.
- No unrelated code has been changed.
- The agent reports exactly what was implemented and what remains.

A phase is not complete because the UI looks finished. The behavior,
network flow, cleanup, and privacy requirements must also pass.

------------------------------------------------------------------------

## 22. Final architecture recommendation

Use this architecture for the MVP:

  Concern                      Decision
  ---------------------------- ------------------------------------------
  Frontend                     React + TypeScript
  3D engine                    Three.js with React Three Fiber
  Physics                      Rapier
  Client state                 Zustand
  Multiplayer                  WebRTC DataChannels
  Signaling                    Node.js + WebSocket
  Room state                   In-memory only
  Match authority              Host browser
  Persistent user data         None on server
  Local preferences            localStorage
  Optional local progression   IndexedDB
  Database                     None
  Analytics                    None
  Accounts                     None
  TURN                         Self-hosted or privacy-reviewed provider

The MVP should prove three things before expanding:

1. The game is fun and usable in a browser.
2. Multiplayer works reliably for small private rooms.
3. The privacy design is enforced by code, tests, and deployment
    settings.

**Privacy is a release requirement. It is not a later enhancement.**
