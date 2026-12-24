---
title: Quick start
description: Team Fortress 2 game files, parsed to JSON.
---

## items_game.json {#items-game}

The data of every item in the game. It's around 7 MB.

```txt URL
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/items_game.json
```

## English {#english}

The texts of the game. Only English for now. It's around 2 MB.

```txt URL
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/tf_english.json
```

## War paint names {#war-paints}

The names of the war paints, with keys like `9_417_field { field_number: 2 }` for the war paint with id 417.

> [!NOTE]
> They aren't in `tf_english.json`, only in this file.

```txt URL
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/tf_proto_obj_defs_english.json
```

## Icons {#images}

The game icon of each item, by its `image_inventory`.

```txt URL
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/images_static.json
```

```json images_static.json
{
    "backpack/player/items/crafting/key": "https://steamcdn-a.akamaihd.net/apps/440/icons/key_large.354829243e53d73a5a75323c88fc5689ecb19359.png"
}
```

## Market images {#market}

The images of the Steam Market, by market name. Items without an icon of their own, like war paints, painted weapons and wears, use these.

```txt URL
https://raw.githubusercontent.com/ByMykel/team-fortress-file-tracker/main/static/images_economy.json
```

```json images_economy.json
{
    "Team Serviced Rescue Ranger (Field-Tested)": "https://community.akamai.steamstatic.com/economy/image/fWFc82js0fmoRAP-qOIPu5THSWqfSmTELLqcUywGkijVjZULUrsm1j-9xgEMaQkUTxr2vTx8mMnvA-aHAfQ_ktk664MayTdinxVwPffhYWBYexDHDPkHC8ot8Qn-WmllsZ46BIa19etXLwvt4tTAMrcpZY0dF5XRW_LXMg-svkNqiKMMLJPYvmqxijrhuDLj"
}
```

## Working with LLMs {#llms}

Everything in these docs is also in [llms.txt](llms.txt), so you can give it to your agent.
