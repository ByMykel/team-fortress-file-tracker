import { downloadFiles } from "steam-game-files";

await downloadFiles({
    game: "team-fortress",
    files: [
        "scripts/items/items_game.txt",
        "resource/tf_english.txt",
        "resource/tf_proto_obj_defs_english.txt",
    ],
    output: "static",
    versionFile: "manifestId.txt",
});
process.exit();
