---
title: How it works
description: How the files get from the game to this repo.
---

## Game files {#game-files}

Unlike Counter-Strike 2, these files aren't inside a VPK archive. They're loose files in the `tf` folder of the game:

```txt Game files
scripts/items/items_game.txt
resource/tf_english.txt
resource/tf_proto_obj_defs_english.txt
```

A [workflow](https://github.com/ByMykel/team-fortress-file-tracker/blob/main/.github/workflows/files.yml) checks Steam once a week, on Sunday morning. That's enough for now, as team-fortress-api is still in development, but it can change later. When the manifest of the game's content depot (441) changes, the [script](https://github.com/ByMykel/team-fortress-file-tracker/blob/main/index.js) downloads only these files from it, saves the manifest id in `manifestId.txt` and commits them as `manifest <id>`.

## Parsing them {#parsing}

They're in Valve's [KeyValues](https://developer.valvesoftware.com/wiki/KeyValues) format, and [`@node-steam/vdf`](https://www.npmjs.com/package/@node-steam/vdf) converts them to JSON. The text files are UTF-16, so they're converted to UTF-8 first.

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

## Other languages {#languages}

The game has a text file per language, but only English is saved here, as it's the only one team-fortress-api uses. To track more, set `LANGUAGES` in the workflow with the names the game uses (`tf_<language>.txt`), or `all`:

```yml files.yml
env:
  LANGUAGES: english,spanish,russian
```

team-fortress-api can then build them with `--languages`.

## Other repos {#other-repos}

[team-fortress-api](/team-fortress-api/) builds the item data with these files.
