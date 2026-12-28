<a href="https://kinetune.com/developers/n8n?utm_source=github&utm_medium=readme&utm_campaign=n8n"><img src="https://kinetune.com/og/developers.jpg" alt="Kinetune for n8n: every video, from your workflows" width="100%"></a>

<h1 align="center">Kinetune for n8n</h1>

<p align="center">
<b>Put music videos, lyric videos, Spotify Canvas loops, cover art and AI songs into your <a href="https://n8n.io">n8n</a> workflows.</b>
</p>

<p align="center">
<a href="https://www.npmjs.com/package/@kinetune/n8n-nodes-kinetune"><img src="https://img.shields.io/npm/v/@kinetune/n8n-nodes-kinetune?color=f2cf2e&labelColor=16161d&logo=npm" alt="npm"></a>
<a href="https://www.npmjs.com/package/@kinetune/n8n-nodes-kinetune"><img src="https://img.shields.io/npm/dm/@kinetune/n8n-nodes-kinetune?color=f2cf2e&labelColor=16161d" alt="npm downloads"></a>
<a href="https://github.com/kinetune/n8n-nodes-kinetune/blob/main/LICENSE.md"><img src="https://img.shields.io/badge/license-MIT-f2cf2e?labelColor=16161d" alt="License: MIT"></a>
<a href="https://kinetune.com/?utm_source=github&utm_medium=readme&utm_campaign=n8n"><img src="https://img.shields.io/badge/Try_Kinetune-free-f2cf2e?labelColor=16161d" alt="Try Kinetune"></a>
</p>

<p align="center">
<a href="#quick-start">Quick start</a> ·
<a href="#every-operation">Operations</a> ·
<a href="#field-guides">Field guides</a> ·
<a href="#changelog">Changelog</a> ·
<a href="https://kinetune.com/developers/n8n?utm_source=github&utm_medium=readme&utm_campaign=n8n">Docs</a>
</p>

Every operation of the [Kinetune](https://kinetune.com/?utm_source=github&utm_medium=readme&utm_campaign=n8n) app is here, and the node works as a tool for n8n's AI Agent too. Paid operations take the exact credits from a quote first, so a workflow never spends more than you saw.

> [!TIP]
> **New in 9.3.0:** lyrics on a music video: **Edit Music Video** takes `lyrics` in its edit. The words follow the song in the lyric style you pick and never cover a face.
>
> **New in 9.2.0:** five more **Visual Styles** for AI music videos and Motion videos: **Felt**, **Collage**, **Epic Fantasy**, **Miniature** and **3D Animation**.
>
> **New in 9.1.0:** make a music video like one you love: **Study Reference Video** takes a YouTube link or your own file, then **Reference: Video ID** makes one that resembles it, with your artist and your song. **Fast Cuts on the Beat** swaps places on the song's beat.
>
> **9.0.0:** **Cancel Video** is gone: once ordered, a video is made to its end. One that can't be made fails by itself and gives its credits back.
>
> Every step that asks the AI now has its price: **Cast Music Video**, **Start Character**, **Rewrite Song Brief** and **Revise Music Video Shot** take **Credits**. Left at 0, the step stops and says the price. **Price Casting** is new.
>
> **New in 8.5.0:** a music video built on an idea keeps the model, kind, format and the rest that idea was written for; only what you change replaces them.
>
> **New in 8.4.0:** **Extend: Video ID** makes the next or previous part of a delivered music video, in the same look with the same people.
>
> **New in 8.1.0:** **Link Artist** takes **Rename Artist to Profile Name**: a profile under another name is connected and the artist takes its exact name.
>
> **8.0.0:** a shorter form. Each operation shows what it needs; everything optional is under **Additional Fields**. Nodes already in your workflows keep their form and work as before.
>
> **7.5.0:** edit a delivered music video by hand, free: **Get Music Video Edit** and **Edit Music Video**, then **Make Edited: Video ID** makes the new version. Lyric videos can hold the picture still (**Picture Moves to the Beat** off).
>
> **6.4.0:** clips cut from a music video's sung shots keep their lip-sync: they play only on their own words in that song's lyric videos (**sync** on each clip). **List Videos** takes **Except Song**.
>
> **6.3.0:** **Import Clips** takes **Your Music Video**: one of your delivered music videos, cut at its shots (its end card left out), so its shots can play in your lyric videos. **List Videos** filters by **Status** (Delivered) and marks the music videos already **In Clip Folder**.

> **New in 6.2.0:** a song with no vocals makes a **Visualizer** (its cover and motion, no lyrics). Lyric videos take **Colours** apart from their lyric style. **Show Clips** and **Play the Song** leave the clips or the song out (a silent video). And **Transcribe Song Again** takes **It Has Vocals** when the analysis missed a song's vocals.

## What you can make

| | What you get | Resource |
|---|---|---|
| 🎬 | **AI music videos**: the artist performs the song, lip-synced | Music Video Storyboard, Video |
| 🎤 | **Lyric videos** in 9:16, 16:9 and 1:1, over clips or a visualizer | Video |
| 🔁 | **Spotify Canvas**: 3 to 8 second loops | Video |
| 🖼️ | **Cover art** made from what the song is about | Cover |
| 🎹 | **Songs made with AI**, even in the artist's own voice | Song Creation |
| 🌐 | **Artist pages** at `kinetune.com/@handle`, with stats | Artist Page |

### Ideas for workflows

- **New song in a Drive folder:** upload it, make a 9:16 lyric video and a Spotify Canvas, and post them to your socials.
- **A label's release calendar:** on release day, make each single's lyric video, cover art and music video, and email the artist the links.
- **An AI agent in Slack or Telegram** that answers *"make a Canvas for my new single"* by quoting the credits and waiting for a yes.
- **From idea to video:** write lyrics from an idea, make two takes of the song with AI, then make a video for the take you keep.

## Quick start

**1. Add the node.** Kinetune is a [verified n8n node](https://n8n.io/integrations/kinetune/).

- **n8n Cloud:** on the canvas, search for **Kinetune** in the nodes panel and drag it in. If it doesn't show up, the instance owner turns on **Verified Community Nodes** in the n8n Admin Panel and restarts the instance.
- **Self-hosted n8n:** search for **Kinetune** on the canvas, or open **Settings → Community nodes → Install** and enter `@kinetune/n8n-nodes-kinetune`.

**2. Add credentials.** Create a **Kinetune API** credential. n8n tests it by reading your account, so you know right away the key works.

| Field | Value |
|---|---|
| **API Key** | A workspace API key (`kt_live_…`) from the API page in the [Kinetune app](https://kinetune.com/?utm_source=github&utm_medium=readme&utm_campaign=n8n) |
| **API Base URL** | `https://kinetune.com` (the default) |

**3. Build your first workflow:** a lyric video for each new song.

| Step | Node | What it does |
|---|---|---|
| 1 | **Song → Create Song** | Uploads the audio from a binary property (or **Song Import → Import Songs** from a release link). |
| 2 | **Song → Get Song** | Repeat until `status` is `ready` (a Wait node between tries), or start from songs already analyzed. |
| 3 | **Video → Quote Video** | Video Type Lyric Video, the song, the formats. Returns the credits and a `quote_id`. |
| 4 | **Video → Create Video** | The same fields and the quote. Returns the video ids at once. |
| 5 | **Video → Get Video** | Repeat until `status` is `completed` (a Wait node between tries): the video holds its download links. Or use a webhook ([Good to know](#good-to-know)). |

## Every operation

Pick a **Resource** (Account, Artist, Artist Page, Character, Clip, Clip Folder, Cover, Idea, Kit, Look, Motion Video, Music Video Storyboard, Referral, Song, Song Creation, Song Import, Video), then its **Operation**. What must be filled in is at the top of the form, and every other field named below is under **Additional Fields → Add Field**. Nodes added before 8.0.0 keep their own form, with every field shown.

| Area | What you can do |
|---|---|
| **Account** | Get the account and its credits, get the options |
| **Workspaces** | List, create, rename, switch type |
| **Referral** | Get the invite link, use a friend's invite code |
| **Artists** | List, create, get, rename, archive; artist image; characters; face checks |
| **Artist pages** | Claim the address, edit and preview the draft, publish, stats, profiles |
| **Songs** | Upload, list, get, rename, archive, cover art, downloads, analysis, lyrics |
| **Song creation** | Write lyrics, price, make takes, Artist Voice |
| **Song import** | Import released songs, follow them, give missing audio |
| **Covers** | Price, make, redraw, list, use, delete |
| **Clips** | Song draft, stock search, browse, similar clips, generate, import, folders |
| **Videos** | Plan, quote, create, get, list, retry, delete, share, remove the Kinetune mark |
| **Community** | Suggest, list, vote, follow ideas |

Artist and song fields are searchable pickers: **From List** searches as you type and loads more as you scroll (songs show as "Title — Artist", and the song for a quote or video lists only analyzed songs), **By ID** takes an id or an expression.

<details>
<summary><b>Account and workspaces</b></summary>

<br>

- **Account:** get the account (the workspace, its plan and credit balance), get the options (lyric styles, visuals, clip moods, transitions and grades, formats, prices).
- **Workspaces** (organizations in the API): list the workspaces of the key's creator (with their type and role; `current` is the key's own), create one they own (an artist's, holding one artist, or a label's, holding a roster), rename the key's workspace or switch its type.
- **Referral:** the key creator's invite link and code, what a friend and they get (`terms`, in credits), this month's rewards and the friends who joined; use a friend's invite code (within 30 days of signing up, before any plan).
- The key needs the `organizations:read` or `organizations:write` scope, ticked when it's created. It keeps acting for its own workspace, so choose a plan in a new workspace and create an API key there to work in it.

</details>

<details>
<summary><b>Artists, characters and face checks</b></summary>

<br>

- **Artists:** list (search by name, limit and offset), create, get, rename, archive.
- **Artist image:** set or remove it (their picture on the artist page and in lists, uploaded from a binary property or a link, with an optional square crop).
- **Characters:** list, start from photos or a finished sheet (reading them costs Get Options `credits.character_read`), draw, keep, discard.
- **Face checks:** get, start, withdraw, for a model. Some models show a real person only once they proved, live on camera, that the face is theirs; one check covers every model that shares it.
- The artist photo operations and Set Artist Picture were removed in 2.0.0: every video keeps the artist from their character.

</details>

<details>
<summary><b>Artist pages</b></summary>

<br>

- **Address:** claim or change the page's address (`kinetune.com/@handle`; **Check Page Address** first, and **Take From My Profile** moves your own username there).
- **Draft:** get the page (address, status and draft), update the draft (theme, colors, font, layout, photo, genres, place, **Sections**, social links and tracking IDs, each its own field; only the fields you add change, and **Sections** replaces the whole list), preview it as fans will see it.
- **Publishing:** publish it (owners and admins; only on the user's say-so) or unpublish it (everything is kept).
- **Stats:** views, visitors, clicks and click rate by day, service, link and referrer.
- **Profiles:** list the artist's links on other services (in page order, with the automatic search's state), add one (the service is recognised from the address), order, update (confirm, hide, show, retitle or correct), remove, and find them again (in the background, from the Apple Music connection). Profiles found automatically stay unconfirmed until the user says they are theirs.

</details>

<details>
<summary><b>Songs, song creation and song import</b></summary>

<br>

- **Songs:** list (by artist, search by title or artist name, analysis status, sort by title or newest, limit and offset), upload (audio, square cover art if you have it, and the song's lyrics if you have them; in an artist workspace the artist can be left empty), get, rename, archive.
- **Cover art:** change it (a binary property or a link; videos already made keep theirs, and the old cover stays on the song); get the download links of the cover (full size) and the audio (as uploaded).
- **Analysis:** get the analysis, analyze again. **Transcribe Song Again** with **It Has Vocals** listens to a song the analysis heard as instrumental for its words.
- **Lyrics:** set or remove the song's lyrics (text, or an SRT, WebVTT or LRC file's contents: videos spell every word your way, timed from the audio).
- **Song creation:** write lyrics from an idea (in the artist's world, sized for the model), price a new song, make 1 to 4 takes with Mureka, Lyria, Eleven Music or MiniMax (from your lyrics, the written ones or an instrumental, in a new voice or the artist's own), get a creation and its takes, list them, and keep or clear the Create a song draft.
- **Artist Voice:** get, set (15 to 30 seconds of the voice, with the singer's consent: a new recording of them reading the phrase Get gives, its words checked before anything is charged) or delete it.
- **Song import:** bring in released songs from the catalog by id (Kinetune fetches the audio and uses each release's cover), follow each import, or give the audio for one it couldn't fetch.

</details>

<details>
<summary><b>Covers</b></summary>

<br>

- **Price a round:** 1 to 4 covers, and a redraw.
- **Make covers:** Kinetune's cover art director makes each a different idea for an analysed song: a style or Kinetune's pick, up to two vibes, the artist on it or not, your idea, and words spelled exactly as the song. With the artist on every cover, **Outfit** dresses them in one of their kept outfits (an id from List Song Covers); left empty, the director designs a new look for the song. Send the **Credits** Price Covers shows; needs a paid plan.
- **Get a round:** covers appear as they are drawn, in about a minute; only covers that pass their check are charged.
- **Redraw** one with a note, **list** a song's covers (every cover it has had, made or uploaded, kept until deleted, and the artist's kept outfits), **use** one (videos already made keep theirs) or **delete** one.

</details>

<details>
<summary><b>Clips and clip folders</b></summary>

<br>

- **Get Song Draft:** the lyric style and clips picture Kinetune picks for a song, at once and without AI.
- **Search stock** photos and clips (a video to import into one of your folders, or one of a Canvas's **Pexels Video IDs**).
- **List** the clips of Stock collections and your folders (length, shape, motion and a preview).
- **Browse Collection** looks inside one Stock collection (Feelings, Places & textures or Seasons & holidays) a page at a time, by Shape, Energy and Sort.
- **Similar Clips** finds clips from Stock and your folders that look and move like one clip (no AI, no credits).
- **Generate** pictures or short clips into your AI folder from a few words, or with **Idea From** the song or its cover, **With** the artist or a cast character, as a video by the **Video Model** you name (its id from Get Options, `video_models.clips`; empty: the default), **Made to Loop** for a Canvas (Credits 0 returns the price; the price shown makes them).
- **Retry Clip Import** or **Dismiss Clip Import** for one that failed.
- **Clip as Rebound** plays a clip forward, then backward, as a Canvas Rebound loops it.
- Delete one of your clips; list, create, get, rename and delete clip folders.
- **Import Clips** cuts a video into clips of 1 to 5 seconds at every scene change, from a YouTube, TikTok or Instagram link, a file URL (Create Upload URL) or a stock video (Search Stock), free.

</details>

<details>
<summary><b>Videos and community</b></summary>

<br>

- **Music video plans:** plan a music video and get a plan, with the places, outfits and props its shots are made from drawn and checked (every model makes each shot from them; no opening frames are drawn any more). **List Opening Frames (Deprecated)** lists frames drawn earlier, which no model is sent, until 2027-06-04.
- **Videos:** quote, create, get, list (by song, artist, type or a search over song, artist and music video concept; a page at a time: pass the result's `next_cursor` as **Cursor** for the next page, `counts` says how many match), retry, delete (lyric videos, Canvases and music videos).
- **Free plan mark:** a Free plan video carries a small Kinetune mark (`marked` on the video and each of its `outputs`). With a plan, **Remove Kinetune Mark** makes it again without the mark, free, once per video (`can_unmark` says when; `unmarking` while it's made).
- **Sharing:** make a delivered video public in the Community (a music video's concept reusable by anyone; tick **I Have the Right to Show the People in It Publicly** for a music video and **Kinetune May Post It on Its Socials** only when the person said so) or private again.
- **Waiting:** while a video waits, get and list return `queue`: why (`plan_limit`, with its place in line, or `render_capacity`, with about how long; `generator_capacity` for a music video waiting for a free generator).
- **Community:** suggest an idea for Kinetune, list and search ideas (most voted or newest, by status and area, yours only), get one with its comments, vote for it or take the vote back, follow it (an email when it ships) or stop.

</details>

## Field guides

### Lyric video

A **Lyric Video** is made from its song: left as it is, it is the song's draft (Get Song Draft shows it). Nothing is designed by AI: a lyric video costs its setup and render.

| Field | What it does |
|---|---|
| **Lyric Style** | How the words move. The draft's when empty. |
| **Colours** | The video's colours apart from its lyric style: the style's own, **From the Cover** (the song's cover's colours), or a set such as Midnight, Ember or Neon. |
| **Visual** · **Visual Strength** | The draft's when empty; how strongly it shows over clips, 0.1 to 1. |
| **Picture** | The draft's, **Clips** or **Visualizer** (the visual fills the frame). A song with no vocals makes a Visualizer. |
| **Show Clips** · **Play the Song** | Off leaves the clips out (the video's ground in its colours) or the song out (a silent video). |
| **Picture Moves to the Beat** | Off holds the picture still: no pulse, punch-in, shake or camera move. |
| **Headline** | None unless you pick one. |

<details>
<summary><b>Clips options</b></summary>

<br>

Clips are short clips cut on the beat from **Clip Moods** (Stock collections, Get Options: `clip_moods`) and **Clip Folders** (up to six together), with:

- **Cuts** (One Clip, Fewer, Even, More)
- **Transitions** (Auto, Impact, Flash, Smooth or None, with Amount and Feel from 0 to 1)
- a **Grade** with its **Grade Strength** (0 to 1)
- up to three **Effects** (Light leak, God rays, Glow, Vignette, Film burn, Film grain, Old footage, Shake, Mirror, Blur in/out, VHS, Glitch, RGB split), each with a Strength
- **Clip Shape**, **Wide Clips Fill** (Cover, Blur or Bars) and **Speed**
- **Seed** picks which clips land where (the same seed makes the same video), and **Variations** (1 to 4, clips only) each draw other clips.

</details>

### Canvas (Spotify)

A 3 to 8 second loop (**Length**, in tenths). From clips, the cover or a visualizer a Canvas costs its setup and render.

| Picture | What it is |
|---|---|
| **Clips** | Clip Moods, Clip Folders or up to three Pexels Video IDs; left empty, the song's own moods |
| **Cover** | The song's cover, with Push In, Drift or Still motion |
| **Visualizer** | A calm visual in the cover's colours |
| **Generate With AI** | A picture made for it; it costs more, so quote first |

<details>
<summary><b>Canvas options</b></summary>

<br>

- **Clips** take a Grade, Wide Clips Fill (or a Fill Colour), Speed, Cut, Seed, Crossfade for a Drift, Camera (Push In, Pull Out) for Rebound and Cuts, Fade at Loop Point for Cuts, Framing Across, Framing Down, Zoom, Rotate and Steady. Clips take a **Grade Strength** too.
- **Generate With AI:** **Idea From** the song or the cover, **With** nobody, the artist or a cast character, as a video made to loop (by the Canvas's default model), or a still.
- **Loop:** Drift (one clip flowing into itself), Rebound (forward, then back: clips or a generated video) or Cuts (two or three clips, calm cuts: clips).
- **Clip Best Spot** finds where a clip loops best, **Clip Steadied** gives a clip with its shake smoothed out.
- **Light** puts a visual over the picture, **Atmosphere** something drifting over it (snow, petals, dust…) and **Effects** up to three effects (the lyric video's, each with a Strength) over any picture, repeating with the loop.
- 5.0.0 replaced the first Canvas maker's fields (Made From, Video Quality, Resolution, Style, Idea From, Direction, Artist in the Visuals, Performer, Stock Photo/Video ID): open a saved Canvas step and pick its Picture again.

</details>

### Music video

A **Music Video** has the song's artist perform it lip-synced, in an AI music video made from their character (**Start Character** first, or the quote fails).

| Choice | Options |
|---|---|
| **Category** | The kind: Performance, Cinematic, Story, Surreal and the others Get Options lists |
| **Style** | A visual style, or Director's Choice |
| **Length** | One format, and the whole song or a section of it (15 seconds to 10 minutes) |
| **Model** | MiniMax H3 Max, or Seedance 2.0, 2.0 Fast, 2.0 Mini or 2.5 when Get Options lists them for you |
| **Quality** | Any quality Get Options lists for the model (left on Model's Default: 768p for MiniMax H3 Max, 720p for Seedance) |
| **Outro** | Ends it on a card after the last shot, the song playing on under it (free). **Outro Card** is Designed by the Director, or the **Release Card** the artist's lyric videos end on, in their lyric style's colours and type. |

The price follows the length, and it takes about 5 minutes per minute of song. A real person in a model that needs a face check passes it first (**Start Face Check** gives the page they open on their phone).

<details>
<summary><b>The storyboard</b></summary>

<br>

- Ideas first, if you want options: **List Music Video Ideas** gives every idea written for the song and what new ones cost (`price.counts`); **Write Music Video Ideas** writes one (**Ideas**: up to three) for the same fields and that **Credits**, each a title, logline, look and who is in it, away from the song's ideas already written (**Get Music Video Ideas** reads them with **Wait for the Ideas** off; **Delete Music Video Idea** removes one). Put the one picked in **Idea: Ideas ID** and **Idea: Number**, and the storyboard is written from it.
- **Write Music Video Storyboard** takes the same fields and the **Credits** it costs (**List Music Video Drafts**: `price.credits` for the same model, kind and part of the song, set in **Price For**: the direction plus the most its pieces cost, at most `price.pieces.pictures` places, set angles and designed props and `price.pieces.sheets` people dressed in their outfits, each with its picture check; a rewrite costs the same, charged once written, only the pieces drawn (one drawn for an earlier draft costs nothing), nothing if it fails). It returns, in a minute or two, the director's concept and its shots (cut between the song's lines) with their lyrics, how each comes in (a cut, or carrying on in a continuous take), how it is framed (`camera`: size, angle and move), and the pieces its shots use, drawn and checked: each place empty and its set angles, each person dressed in their outfit, each designed prop alone. **Get Storyboard** shows each shot with the keys of its pieces (`pieces`).
- **Shots Meet** is Edited (the shots meet with a cut) or Continuous Takes.
- Under **Revise**, give a plan id and a note to rewrite it (the next draft).
- When it's right, quote and create with its **Plan ID**: the video is made from exactly that plan, with no creative direction line and no lines for the pieces already drawn in its quote (the storyboard paid for them).
- **Plan Music Video** waits the minute or two the director takes; with **Wait for the Storyboard** off it answers at once with the storyboard being written, and **Get Music Video Plan Being Written** reads it, its shots as they are written, then its pieces (`phase` `drawing`, `pictures` done of total), until its `status` is `ready` (`plan_id`).
- **Test the Chorus First** makes only the plan's chorus shots (about 20 seconds) at 480p for a fraction of the price, to check the face, the look and the lip-sync; the quote's `test` says which shots and seconds. Then order the whole video with the same Plan ID.
- **Outfit From the Kit** dresses the artist in a kit outfit in every shot; leave it empty and the director dresses them.
- **Only What's in My Kit** keeps the video to what the kit's pictures show (no other place, prop, person or lighting change): on by default once the direction names a kit piece by @handle; choose On or Off to decide yourself.
- **Performer (Character ID)** lets any character perform instead of the song's artist (List Characters: an artist's or the cast); leave it empty and the artist performs.

</details>

<details>
<summary><b>The artist kit, place angles and the storyboard's pieces</b></summary>

<br>

- **The kit** holds the artist's outfits and the workspace's places and props, each with an @handle. **Add Kit Piece** takes an image from a binary property, a link or a stock photo (Search Stock), with an optional **Crop** rectangle (a prop cut out of a bigger photo).
- Name a piece in **Direction** (`the @blue-set on the @rooftop`) and it is used exactly as it is; the director designs the rest. Words in (parentheses) in the lyrics are backing vocals, sung off camera.
- **Draw Place Angles** draws a kit place again from other sides (Three-Quarter, Side, Low): leave **Draw Them** off for the price, then turn it on (with the **Credits** shown) to draw them, about a minute. Each comes back as a new place, `pending` until **Change Kit Piece** with **Keep (A Pending Piece)** keeps it or **Delete Kit Piece** leaves it out. A direction that names places of one set gets them as one set: the director cuts between the angles.
- **Describe Kit Piece** draws an outfit, place or prop from its **Name** and **What It Looks Like**, no image needed (a place empty, an outfit laid out with nobody wearing it, a prop alone): leave **Draw Them** off for the price, then turn it on with the **Credits** shown. It comes back `pending` in that artist's kit, kept or left out the same way.
- **List Storyboard Pictures** shows every picture its shots are made from that is drawn (its places and their angles, the outfits drawn on its people, the props the director designed), each by key (`place:3`, `outfit:1`, `outfit:world`, `person:1`, `prop:2`) with its price and its picture once drawn.
- Writing the storyboard draws them all (up to its price's pieces). **Draw Storyboard Pictures** draws one that failed, or one again (**Draw Again**): leave **Draw Them** off for the price, then turn it on with the **Credits** shown. Any still undrawn is drawn with the video, in its quote. Every drawn picture also waits in the artist's kit, `pending`, until **Change Kit Piece** with **Keep (A Pending Piece)** keeps it or **Delete Kit Piece** leaves it out.
- **Change Storyboard Shots** changes only the shots you name before filming, each from its own note, at the price **Price Storyboard Shots** gives; every other shot stays as it was.
- **Leave Out a Set Angle** writes the next version without one angle.

</details>

<details>
<summary><b>Revising after delivery</b></summary>

<br>

While `revisable_until` (Get Video) is ahead:

- **Price Music Video Revision** says what revising each shot costs (`rewrite_credits` for the director, `shots[].credits` to film it, the setup paid once as `base_credits`).
- **Revise Music Video Shot** has the director rewrite a shot from its **Note**, for the `rewrite_credits` of the price above in **Credits** (each shot); add **More Shots**, each with its own note, to change several in one revision (up to 12).
- Quote and create its plan id with the video's quality: only the shots made again are charged, and the revision is a new video.
- **Get Music Video Edit** and **Edit Music Video** (while `editable_until` is ahead, free) change everything but the filming: which take each cut plays, a cover over any cut (with a picture nobody sings in), a part taken out of a shot nobody sings in (`plays`: the rest slows down to fill its time, at most by 30%), framing, filters, effects, transitions, the length and the release card. Change `edit` and give it back whole, then quote and create with **Make Edited: Video ID**: a new version, the first one of a video free.
- A delivered music video's `shots[].frame_url` is a picture of each shot as it came out, and `music_video.review` is the director's notes: each shot that needs a fix or could be better, with `finding`, `at_seconds` and a ready revision `note` to pass to **Revise Music Video Shot** (an empty list: every shot passed).

</details>

### Motion videos

A **Motion Video** is a music video made with code: worlds, light, camera and type that move with the song.

- **List Motion Video Drafts** gives a song's plans, every idea written for it (`ideas`: each with its `plan_id`, `index` and the `draft` built from it) and what ideas cost (`price.counts`: one, two or three).
- **Write Motion Video Ideas** writes one idea (**Ideas**: up to three) for that **Credits** (a **Direction**, **Kind**, **Visual Style**, **Format** and **Length** are optional), each different from every idea already written for the song; each has a picture and what its score costs (`score_credits`). **Revise** follows an earlier plan, with a note.
- Who is in it: **Artist On Screen** puts the artist in every idea (from their character sheet) or in none, and **Cast** set to **Exactly These People** casts only the **People** listed (each a **Who** with a **Look**, or a saved character's **Character Handle** drawn from its sheet). List Motion Video Drafts' `story_people` suggests who the song's story names; each idea answers who it casts (`cast`).
- **Write Motion Video Storyboard** writes the shots of the **Idea** picked, for its `board_credits`: each shot with its time, the director's note and the picture it will use, nothing drawn yet. **Set Motion Video Shot Picture** shows a **Shot** with another of its pictures, free; **Change Motion Video Shot** with **New Picture** adds a picture you describe. **Draw Motion Video** then draws the pictures its shots use, for the plan's `draw_credits`.
- **Write Motion Video Score** does both in one go, for the same total; **Get Motion Video Plan** reads a plan while it is written and after, and **Get Motion Video Preview** gives what a player needs to play it once drawn, free.
- **Change Motion Video Shot** changes one **Shot** of a written score from a **Note** in your words, for the plan's `revise_credits`. The change is a new draft (follow its ID); when the director can't make it and keep it on the music, nothing is charged.
- **Edit Motion Video** edits a drawn draft by hand, free: its shots, look and captions as **Get Motion Video Preview** gives them (`score`), with what changed. The first edit is a new version (follow its ID), then it saves on that version. **Edited From** (the plan's `updated_at`) refuses an edit of a draft changed since.
- **Delete Motion Video Idea** removes an **Idea** (its plan's ID and index) from the song's ideas library for good, with every storyboard and draft built from it. Videos made from it stay, and nothing is refunded. An idea whose draft is being built waits until it's ready. Writing a storyboard again for an idea that has one gives a new draft beside it; the earlier one stays.
- **List Motion Video Storyboard Versions** lists every version of a storyboard (its first one, each rewrite, each shot changed and its drawing), oldest first, with the note each was written from and whether a video was made from it; **Delete Motion Video Storyboard Version** deletes one a video wasn't made from (its pictures stay, nothing is refunded).
- Then **Quote Video** and **Create Video** with **Video Type** Motion Video and the **Motion Video Plan ID** (and **Formats**, else the plan's). A plan's pictures each carry a `label` (what it shows, in plain words; null on older plans: use `name`).
- Or **Made From** set to **Made for Me**: **Quote Video** and **Create Video** with a **Direction**, **Kind**, **Visual Style**, **Artist On Screen**, **Cast (JSON)** and **Length** instead of a plan. One video writes an idea, its storyboard, draws and renders it with no stop; the quote prices each step (the pictures at the most it may draw: those not drawn are given back, and when it fails only the steps made are charged).

## Good to know

| | |
|---|---|
| **Plan** | Uploading and making videos need an active plan: without one, those operations fail with `plan_required` (choose a plan in the app). Create Artist fails the same way in a label or creator workspace that already holds as many artists (projects) as its plan does (Get Account: `limits.artists`): move up a plan in the app. |
| **Storage** | They also need room in the plan's storage (Get Account: `storage`): `storage_full` means delete videos or archive songs you no longer need, or move up a plan. |
| **Credits** | Creating a video spends credits. Quote it first: the quote is the exact number of credits, and creating with that quote id charges only when the video is delivered. |
| **Webhooks** | To continue a workflow when a video is ready, set its callback URL to an n8n Webhook node; deliveries are signed with the `Kinetune-Signature` header. |

## More from Kinetune

| | |
|---|---|
| 📚 **Docs** | [Docs for this node](https://kinetune.com/developers/n8n?utm_source=github&utm_medium=readme&utm_campaign=n8n), the [REST API](https://kinetune.com/developers/rest?utm_source=github&utm_medium=readme&utm_campaign=n8n) and [pricing](https://kinetune.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=n8n) |
| ⌨️ **Terminal** | [kinetune/cli](https://github.com/kinetune/cli): the same operations from the terminal |
| 🤖 **Agents** | [kinetune/skills](https://github.com/kinetune/skills): the Kinetune skill for Claude Code, Codex and Cursor, and the MCP server |
| 🌐 **The app** | On the [web](https://kinetune.com/?utm_source=github&utm_medium=readme&utm_campaign=n8n), [iPhone](https://apps.apple.com/app/id6821154371) and [Android](https://play.google.com/store/apps/details?id=com.kinetune.app) |
| 💬 **Help** | [Open an issue](https://github.com/kinetune/n8n-nodes-kinetune/issues) or write to support@kinetune.com |

## License

MIT

## Changelog

### 9.3.0

- **Edit Music Video** takes `lyrics` `{style, colours}` in the edit: the song's words over the picture, in one of Get Options' `music_video.lyric_styles`, placed shot by shot so they never cover a face

### 9.2.0

- **Visual Style** has five more choices, for AI music videos and Motion videos: **Felt**, **Collage**, **Epic Fantasy**, **Miniature** and **3D Animation**.

### 9.1.0

- **Check Reference Video**, **Study Reference Video**, **Get Reference Video**, **List Reference Videos** and **Delete Reference Video Study**: the director studies a music video, from a YouTube link or your own file. Paid once per video, then used on any song.
- **Reference: Video ID**, **Reference: Keep**, **Reference: How Close** and **Reference: Pace** on ideas, storyboard, casting, quote and video: yours resembles it, with your artist, your song and your story.
- **Fast Cuts on the Beat** on the same operations: one move filmed in several places and swapped on the song's beat. The quote counts the extra footage.

### 9.0.0

- **Cancel Video** is removed: once ordered, a video is made to its end. A workflow that still has it stops with that message; delete the step. A video that can't be made, or takes too long, fails by itself and gives its credits back. Every other operation works as before, in every node version.
- **Cast Music Video**, **Start Character**, **Rewrite Song Brief** and **Revise Music Video Shot** cost credits and take **Credits**, the price you agreed to: left at 0, the step stops and says the price. Read it first with **Price Casting** (new), Get Options (`credits.character_read`), Get Song (`brief.rewrite_credits`) or Price Music Video Revision (`rewrite_credits`).
- **Start Character** needs a plan in every mode.
- A plan takes a number of new songs a month (Get Account: `limits.songs`).
- **Change Storyboard Shots**: before a music video is filmed, change only the shots you name, each from its own note. Set **Credits** to the price **Price Storyboard Shots** gives for them; it is charged once the new version is saved, nothing when a note is refused or it fails. It gives the storyboard's next version, with every other shot, place, outfit and picture exactly as it was; `changed` says what each shot was before.

### 8.5.1

- **Phrase Recording URL** on Set Up Artist Voice says what Kinetune now checks: a new recording of the singer reading the phrase Get Artist Voice gives. The phrase is new for each setup, and its words are checked before anything is charged. Workflows that sent a recording of the old fixed phrase need a new one.

### 8.5.0

- **Idea: Ideas ID** on a storyboard, casting, quote or video: the model, category and format left at their defaults are the idea's own, no longer One Take, Performance and 9:16.
- **Format** on Write Motion Video Score, Write Motion Video Storyboard and Draw Motion Video: the format the video will be made in, so its pictures are drawn in that shape.

### 8.4.0

- **Extend: Video ID** and **Extend: Side** on Quote and Create Music Video, Write Music Video Storyboard and Write Music Video Ideas: the next or previous part of a delivered music video, its look, people, model and format kept. Join the parts with **Merge Music Videos**.

### 8.3.0

- **Merge Music Videos**: two or more delivered music videos of one song, made apart, join as one project. Its Project ID goes in Get Music Video Edit, Edit Music Video and Make Edited, like a video's: one new music video, edited again like any other.

### 8.2.0

- **Muse Video 2** joins the music video models (`muse-video-2`, Meta's model, 720p, cut shots only). It lip-syncs to your song, which it keeps as its soundtrack. Like every model, it can be ordered once Get Options lists it for you.

### 8.1.0

- **Link Artist** takes **Rename Artist to Profile Name** (under Additional Fields): when the catalog profile has another name, the artist is renamed to that exact name and connected in one step. Off, a different name is refused as before. Turn it on only once the user agreed to the rename.

### 8.0.0

- Node version 3, for nodes you add from now on: required fields and the main choices are at the top, and every optional field is in one **Additional Fields** collection per operation.
- Nodes already in your workflows (versions 1 and 2) are unchanged: same fields, same requests. To use the new form, add the node again.
- **Update Artist Page** has a field for each part of the draft (sections, colors, font, buttons, layout, photo, social links, tracking IDs) instead of **More Page Fields (JSON)**. A field you don't add is kept; an empty one goes back to the theme's own.
- **Create Song** without a cover file adds the song without cover art, unless you name a **Cover Binary Property**.

### 7.5.0

- **Get Music Video Edit** and **Edit Music Video**: a delivered music video changed by hand, free; **Make Edited: Video ID** on Quote and Create Music Video makes it as a new version. A cut's `plays` takes a part out of a shot nobody sings in: the rest slows down to fill its time.
- Motion videos can end on a release card.
- Lyric videos take **Picture Moves to the Beat**: off holds the picture still.
- **Headline** left as it is shows no headline (it used to show the lyric style's own). Pick one to show it.

### 7.4.0

- **Generate Clips** takes **Folder ID**: the clip folder they land in (List Clip Folders). Empty: your AI folder, as before.

### 7.3.0

- **Make Covers** takes **Outfit**: a kept outfit the artist wears on every cover of the round.

### 7.2.0

- **Remove Kinetune Mark**: a Free plan video's Kinetune mark removed with a plan, free, once per video. Get Video and List Videos pass `marked`, `can_unmark` and `unmarking` through, and `marked` on each output.

### 7.1.0

- **Referral**: **Get Invite Link** and **Use Invite Code**.

### 7.0.0

- The storyboard shows the references: **Write Music Video Storyboard** draws and checks the places, outfits and props its shots are made from (its price: the direction plus those pieces, only the ones drawn charged), and **Get Storyboard** lists each shot's pieces. No opening frames are drawn or sent on any model.
- **Draw Opening Frame** is removed (the API answers 410). **List Opening Frames** is deprecated: it lists frames drawn earlier until 2027-06-04; use **List Storyboard Pictures**.

### 6.11.1

Clearer descriptions and options; no change to what operations do.

### 6.11.0

- **Edit Motion Video**: a drawn motion video's shots, look and captions edited by hand, free.
- **Cast Motion Video**: the people an idea casts, proposed to be drawn as character sheets.

### 6.10.0

- **List Music Video Ideas**, **Write Music Video Ideas**, **Get Music Video Ideas** and **Delete Music Video Idea**: ideas for a song's music video to pick from, paid per count; **Idea: Ideas ID** and **Idea: Number** build a storyboard (or a video without one) on the idea picked.
- Motion videos: **Made From** **Made for Me** quotes and creates a motion video from a brief in one go (an idea, its storyboard, drawn and rendered), or from one of the song's ideas (**Idea Plan ID** and **Idea Number**: none is written).

### 6.9.0

- **MAGI-2** joins the music video models (`magi-2`, 1080p). It doesn’t lip-sync to a song: its videos have nobody singing on camera, under your song, in the kinds that work that way. Like every model, it can be ordered once Get Options lists it for you.
- **List Motion Video Storyboard Versions** and **Delete Motion Video Storyboard Version**: a motion video storyboard keeps every version, like a music video's.
- A music video's shot list is now its storyboard: the **Music Video Storyboard** resource and its operations (**Write Music Video Storyboard**, **List Storyboard Versions**…) are renamed; workflows keep working (the values are unchanged).

### 6.8.0

- **Delete Motion Video Idea**: an idea leaves the song's ideas library for good, with its storyboards and drafts; videos made from it stay.

### 6.7.0

- **Write Motion Video Storyboard**, **Set Motion Video Shot Picture** and **Draw Motion Video**: a motion video's shots written first, read and changed (a shot's picture swapped free, or a new one described), then drawn. **Change Motion Video Shot** takes **New Picture**.

### 6.6.0

- **Write Motion Video Ideas** writes one idea by default: **Ideas** asks for up to three, each different from every idea already written for the song. **List Motion Video Drafts** lists every idea written for the song with the draft built from each, and the price of one, two or three ideas.

### 6.5.0

- **Write Motion Video Ideas** takes **Artist On Screen** and a **Cast**: exactly who all three ideas cast, each person described by a look or played by one of your saved characters.

### 6.4.2

- **List Videos**' Status choices in alphabetical order (the release check refused 6.3.0 to 6.4.1, so this is the first of them on npm).

### 6.4.1

- **Describe a Made-Up Person** and a casting's people can be any age the story needs: a child, a teenager, an adult or an elder. A real person (photos, camera) must still be an adult.

### 6.4.0

- Clips cut from a music video's sung shots answer **sync** (their song and seconds) and play only on their own words in that song's lyric videos, from their own frame, at speed 1; **Create Lyric Video** with your own clips refuses one placed elsewhere. Shots where nobody sings play anywhere.
- **List Videos** takes **Except Song**: every song's videos but that one's.

### 6.3.0

- **Import Clips** takes **Your Music Video**: a delivered music video of yours, cut at its shots into clips (its end card left out), for your lyric videos.
- **List Videos** takes **Status** (Delivered, Queued, In Production, Failed or Cancelled) and **In Clip Folder** (each music video says whether it is already cut into that folder).

### 6.2.0

- Lyric videos take **Colours** apart from their lyric style: the style's own, the song's cover's, or a set (Midnight, Ember, Neon…).
- Lyric videos take **Show Clips** and **Play the Song**: leave the clips or the song out of the video (off: a silent video).
- **Transcribe Song Again** takes **It Has Vocals**: a song the analysis heard as instrumental is listened to for its words (nothing is charged if none are heard).
- A song with no vocals makes a **Visualizer**: its cover and motion, no lyrics.

### 6.1.0

**Visual Strength** on lyric videos: how strongly the visual shows over clips (0.1 to 1; 0 keeps the visual's own level).

### 6.0.4

Source formatted with the n8n starter's Prettier config (no change in behaviour).

### 6.0.3

Built for ES2019, as n8n's starter (no change in behaviour).

### 6.0.2

The icon is the full yellow K tile, without its border.

### 6.0.1

The credential test is declared as n8n's starter does it (no change in behaviour).

### 6.0.0

Operations are grouped by **Resource** (node version 2; version 1 workflows keep the flat Operation list). Breaking: a lyric video is made from its song's draft, changed with Lyric Style, Visual and Picture. Saved lyric video designs are gone, with the fields and operations that used them: Look ID, Clip Looks, List Looks, Get Look, Get Look Clips, Rename Look, Delete Look, Set Look Visibility and Save as Look. A music video's Outro Look ID became **Outro Card**, and Headline's default value is now `default`. Music video concepts (Save, List, Get and Delete Music Video Look) stay. Saved workflows that used the removed fields need those steps set again.
