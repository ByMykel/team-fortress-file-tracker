---
title: How it works
description: How the files get from the game to this repo.
---

## New versions {#new-versions}

A [workflow](https://github.com/ByMykel/team-fortress-file-tracker/blob/main/.github/workflows/update.yml) looks for a new version of the game. If the manifest id of the game's content depot (441) is the same as the one in [`manifestId.txt`](https://github.com/ByMykel/team-fortress-file-tracker/blob/main/static/manifestId.txt), it stops there. If it's new, only the files that changed are downloaded.

> [!NOTE]
> It runs once a week, on Sunday morning. That's enough for now, as team-fortress-api is still in development, but it can change later.

## Downloading the files {#downloading}

Unlike in Counter-Strike 2, these files aren't inside a VPK archive. They're loose files in the `tf` folder of the game, so [`steam-game-files`](https://github.com/ByMykel/steam-game-files) downloads only the ones that [`download-files.ts`](https://github.com/ByMykel/team-fortress-file-tracker/blob/main/download-files.ts) asks for:

```txt Game files
scripts/items/items_game.txt
resource/tf_english.txt
resource/tf_proto_obj_defs_english.txt
```

## Parsing them {#parsing}

They're in Valve's [KeyValues](https://developer.valvesoftware.com/wiki/KeyValues) format, and `steam-game-files` converts them to JSON. The text files are UTF-16, so they're converted to UTF-8 first.

```txt items_game.txt
"5021"
{
    "name"             "Decoder Ring"
    "prefab"           "valve"
    "item_name"        "#TF_Tool_DecoderRing"
    "image_inventory"  "backpack/player/items/crafting/key"
    "min_ilevel"       "5"
}
```

```json items_game.json
{
    "5021": {
        "name": "Decoder Ring",
        "prefab": "valve",
        "item_name": "#TF_Tool_DecoderRing",
        "image_inventory": "backpack/player/items/crafting/key",
        "min_ilevel": 5
    }
}
```

Numbers are converted too, so `"5"` is `5`. If a section is repeated, it's merged into one.

After that, the workflow saves the files in [`static`](https://github.com/ByMykel/team-fortress-file-tracker/tree/main/static) and commits them as `chore: update game files (manifest <id>)`.

## Other languages {#languages}

The game has a text file per language, but only English is saved here, as it's the only one team-fortress-api uses. To track more, add their files, which are called `tf_<language>.txt`:

```js download-files.ts
files: [
    "resource/tf_english.txt",
    "resource/tf_spanish.txt",
],
```

team-fortress-api can then build them with `--languages`.

## Other repos {#other-repos}

[team-fortress-api](/team-fortress-api/) builds the item data with these files.
