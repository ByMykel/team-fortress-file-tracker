# Team Fortress 2 File Tracker

The TF2 item schema, English text and item images as JSON.

```
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/items_game.json
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/tf_english.json
```

| File | From |
| --- | --- |
| `items_game.json` | `tf/scripts/items/items_game.txt` |
| `tf_english.json` | `tf/resource/tf_english.txt` |
| `tf_proto_obj_defs_english.json` | `tf/resource/tf_proto_obj_defs_english.txt` (war paint names) |
| `images_static.json` | Item icons by `image_inventory` |
| `images_economy.json` | Steam Market images by market name |

Parsed with [@node-steam/vdf](https://github.com/node-steam/vdf), like counter-strike-file-tracker, so numbers become numbers.

A [workflow](.github/workflows/files.yml) checks Steam twice a day (02:00 and 06:00 UTC), as TF2 updates usually come out between 19:00 and 03:00 UTC. When the manifest of the content depot (441) changes, it downloads these files, saves the manifest id in `static/manifestId.txt` and commits them as `manifest <id>`, then starts the [team-fortress-api](https://github.com/ByMykel/team-fortress-api) update. It needs a Steam account in the `USERNAME` and `PASSWORD` secrets, and a `PAT_TOKEN` that can start workflows in team-fortress-api.

Only English is exported, that's all team-fortress-api uses. To track other languages, set `LANGUAGES` in the workflow with the names the game uses (`tf_<language>.txt`), or `all`:

```yaml
env:
  LANGUAGES: english,spanish,russian
```

team-fortress-api can then build them with `--languages`.
