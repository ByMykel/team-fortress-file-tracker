// Downloads the TF2 item schema and text files from Steam and saves them as
// JSON in static/. Run by the workflow: node index.js <username> <password>
//
// Only English is saved. LANGUAGES=english,spanish (or all) saves more,
// named like the game files: tf_<language>.txt
const fs = require('fs');
const path = require('path');
const parser = require('@node-steam/vdf');
const SteamUser = require('steam-user');

const APP_ID = 440;
// The loose tf/ files are in the content depot; the other one is a fallback
// in case Valve moves them.
const DEPOTS = [441, 232251];
const OUT_DIR = path.join(__dirname, 'static');
const TEMP_DIR = path.join(__dirname, 'temp');
const MANIFEST_ID_FILE = path.join(OUT_DIR, 'manifestId.txt');
const LANGUAGES = (process.env.LANGUAGES || 'english').split(',').map(language => language.trim());

const SCHEMA = 'scripts/items/items_game.txt';
const TEXT_FILE = /^resource\/tf_(?:proto_obj_defs_)?([a-z]+)\.txt$/;

const wanted = file =>
    file === SCHEMA ||
    (TEXT_FILE.test(file) && (LANGUAGES.includes('all') || LANGUAGES.includes(file.match(TEXT_FILE)[1])));

// Manifest paths look like "tf\scripts\items\items_game.txt"
const gamePath = filename => filename.replace(/\\/g, '/').replace(/^tf\//i, '');

// The text files are UTF-16, items_game.txt is UTF-8
const readText = file => {
    const buf = fs.readFileSync(file);
    if (buf[0] === 0xff && buf[1] === 0xfe) return buf.toString('utf16le').slice(1);
    if (buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) return buf.subarray(3).toString('utf8');
    return buf.toString('utf8');
};

const save = (gameFile, source) => {
    const name = path.basename(gameFile, '.txt');
    fs.writeFileSync(path.join(OUT_DIR, `${name}.json`), JSON.stringify(parser.parse(readText(source)), null, 4));
    console.log(`Saved ${name}.json`);
};

const downloadWithRetry = async (user, depot, file, target, attempts = 3) => {
    for (let attempt = 1; ; attempt++) {
        try {
            return await user.downloadFile(APP_ID, depot, file, target);
        } catch (error) {
            if (attempt === attempts) throw error;
            const wait = Math.min(60000 * 2 ** (attempt - 1), 300000);
            console.log(`Download failed, retrying in ${wait / 60000} min (${attempt}/${attempts})`);
            await new Promise(resolve => setTimeout(resolve, wait));
        }
    }
};

const update = async (accountName, password) => {
    const user = new SteamUser();
    console.log('Logging into Steam...');
    user.logOn({ accountName, password, logonID: 2121 });
    await new Promise((resolve, reject) => {
        user.once('loggedOn', resolve);
        user.once('error', reject);
    });

    const { depots } = (await user.getProductInfo([APP_ID], [], true)).apps[APP_ID].appinfo;
    const latest = depots[DEPOTS[0]].manifests.public.gid;
    const existing = fs.existsSync(MANIFEST_ID_FILE) ? fs.readFileSync(MANIFEST_ID_FILE, 'utf8').trim() : '';
    console.log(`Latest manifest ${latest}, saved ${existing || 'none'}`);
    if (latest === existing) {
        console.log('No new game files');
        return user.logOff();
    }

    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.mkdirSync(TEMP_DIR, { recursive: true });
    for (const depot of DEPOTS) {
        const { manifest } = await user.getManifest(APP_ID, depot, depots[depot].manifests.public.gid, 'public');
        const files = manifest.files
            .filter(file => /^tf[\\/]/i.test(file.filename) && wanted(gamePath(file.filename)))
            .map(file => ({ file, gameFile: gamePath(file.filename) }));
        if (!files.some(({ gameFile }) => gameFile === SCHEMA)) continue;

        for (const { file, gameFile } of files) {
            const target = path.join(TEMP_DIR, path.basename(gameFile));
            console.log(`Downloading ${gameFile} from depot ${depot}`);
            await downloadWithRetry(user, depot, file, target);
            save(gameFile, target);
        }
        fs.writeFileSync(MANIFEST_ID_FILE, latest);
        fs.rmSync(TEMP_DIR, { recursive: true, force: true });
        return user.logOff();
    }
    throw new Error(`${SCHEMA} not found in depots ${DEPOTS.join(', ')}`);
};

const [accountName, password] = process.argv.slice(2);
if (!accountName || !password) {
    console.error('Usage: node index.js <username> <password>');
    process.exit(1);
}
update(accountName, password).then(
    () => process.exit(0),
    error => {
        console.error(error);
        process.exit(1);
    }
);
