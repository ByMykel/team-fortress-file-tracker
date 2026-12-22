<div align="center">

# Team Fortress 2 File Tracker

Team Fortress 2 game files and item images, as JSON.

[Docs](https://bymykel.github.io/team-fortress-file-tracker/) · [Image status](https://bymykel.github.io/team-fortress-file-tracker/images.html) · [Report an issue](https://github.com/ByMykel/team-fortress-file-tracker/issues)

<img src="https://steamcdn-a.akamaihd.net/apps/440/icons/soldier_officer_large.1ea830725bac691645665cc036f60f910c8a0233.png" width="120" alt=""> <img src="https://steamcdn-a.akamaihd.net/apps/440/icons/c_directhit_large.31d7e610cd6d9b13c0df674b4f344b1133032374.png" width="120" alt=""> <img src="https://steamcdn-a.akamaihd.net/apps/440/icons/key_large.354829243e53d73a5a75323c88fc5689ecb19359.png" width="120" alt=""> <img src="https://steamcdn-a.akamaihd.net/apps/440/icons/w_minigun_large.8d94ccc2c7ea7d375d0398171e573871fc8d2563.png" width="120" alt=""> <img src="https://steamcdn-a.akamaihd.net/apps/440/icons/treasure_hat_01_large.d9b4c785f110de969f675b21aa69f864231ab381.png" width="120" alt="">

</div>

## items_game.json

The data of every item in the game. It's around 11 MB.

```
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/items_game.json
```

## Texts

Only English is saved for now. `tf_english.json` has the texts of the game, and `tf_proto_obj_defs_english.json` has the names of the war paints.

```
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/tf_english.json
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/tf_proto_obj_defs_english.json
```

## Images

`images_static.json` has the game icon of each item, by its `image_inventory`. `images_economy.json` has the images of the Steam Market, by market name.

```
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/images_static.json
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/images_economy.json
```

## How it works

A workflow checks once a week if there is a new version of the game. That's enough for now, as [team-fortress-api](https://github.com/ByMykel/team-fortress-api) is still in development. When there is one, it downloads the files from Steam with [`steam-user`](https://github.com/DoctorMcKay/node-steam-user), converts them from Valve's [KeyValues](https://developer.valvesoftware.com/wiki/KeyValues) format to JSON with [`@node-steam/vdf`](https://www.npmjs.com/package/@node-steam/vdf) and starts the update of team-fortress-api.

[How it works](https://bymykel.github.io/team-fortress-file-tracker/how-it-works.html) explains the whole process, and how to save other languages.

## License

[MIT](LICENSE). Not affiliated with Valve. Team Fortress is a trademark of Valve Corporation. All game content, including names, images and data, belongs to Valve or its respective owners.
