// One item per line: id|act|category|name|how|needs|m:missable note
// "# Heading" starts an area, "@ Label" a group inside it. Lines run in play order. A leading d on the category marks Sea of Sorrow.
//
// IDS ARE PERMANENT. People's saved ticks are stored under them, so:
//   - change names, text, order or areas freely, but never edit or reuse an id
//   - if an id really must change, add  'old-id':'new-id'  to RENAMED below
//   - run  node check-ids.mjs  before pushing; it fails if any shipped id went missing
window.RENAMED={};

window.DATA=`# Moss Grotto
secret-start-room|1|secret|Hidden room at the start|Right beside where the game begins.
mossberry-1|1|pick|Mossberry 1|Top of the room northwest of the start. Go left, climb a few platforms, then head right.
mossberry-2|1|pick|Mossberry 2|Top of the big room to the east, on the way forward.|SS
secret-bone-bridge|1|secret|Room under the bone bridge|Drop off the bone bridge into the water, then swim left through the ribs.
moss-mother|1|boss|Moss Mother|At the Ruined Chapel, right after its bench.
do-chapel-maid|1|todo|Talk to the Chapel Maid|At the Ruined Chapel, once Moss Mother is beaten.
@ Small pickups (spots are on the map)
small-f01|1|pick|Frayed Rosary String|Spot marked on the map.
# Bone Bottom
do-bone-bottom|1|todo|Meet Pebb and Flick|Rest at the bench in Bone Bottom, then talk to both.
craftmetal-1-pebb|1|metal|Craftmetal 1: Pebb|Bone Bottom shop, 60 rosaries.
magnetite-brooch|1|tool-y|Magnetite Brooch|Pebb, Bone Bottom shop, 120 rosaries. Grindle stocks it in Act 3.
mask-shard-1-pebbs-shop|1|mask|Mask Shard 1: Pebb's shop|Bone Bottom shop, 300 rosaries.
@ Come back later
do-bone-board|1|todo|Read the wish board|Next to the bench, on your first trip back after the Bell Beast.
garb-of-the-pilgrims|1|wish|Garb of the Pilgrims|On the board after the Bell Beast: 12 Pilgrim Shawls. Counts toward Silk and Soul.||m:Gone from the board once Act 3 starts.
bone-bottom-repairs|1|wish|Bone Bottom Repairs|On the board after the Bell Beast: 200 shell shards. Leads to A Lifesaving Bridge.
volatile-flintbeetles|1|wish|Volatile Flintbeetles|Bone Bottom board, after visiting Greymoor or Shellwood: 3 Flintgems.||m:Gone in Act 3. The locket survives on the floor of Survivor's Camp in the Marrow, but the journal entry does not.
memory-locket-1-volatile-flintbeetles|1|locket|Memory Locket 1: Volatile Flintbeetles|Reward for the wish of the same name.
wanderer-crest|1|crest|Wanderer Crest|Chapel of the Wanderer in Bonegrave.|CG
mossberry-5|1|pick|Mossberry 5|Carried by an Aknid above Bonegrave.|CG
simple-key-1-pebb|1|key|Simple Key 1: Pebb|Bone Bottom shop, 500 rosaries. Pricey early; come back for it.
a-lifesaving-bridge|1|wish|A Lifesaving Bridge|On the board once the Repairs are done and you have been to Greymoor: 300 shell shards. Mandatory for Silk and Soul.
an-icon-of-hope|1|wish|An Icon of Hope|On the board after the bridge, once you reach the Citadel: 440 shell shards. Do it before Act 3.||m:Clear the whole Bone Bottom board before Act 3.
# The Marrow
secret-marrow-floor|1|secret|Collapsing floor near Sherma's gate|Early Marrow, the floor on the left.
do-sherma-gate|1|todo|Open the gate for Sherma|Use the hidden way under the floor to get behind the gate and open it.
do-marrow-bench|1|todo|Pay for the Marrow bench|Past Sherma's gate, 30 rosaries.
shard-pendant|1|tool-y|Shard Pendant|Small room west of the tall central shaft.
string-marrow|1|pick|Frayed Rosary String: The Marrow|Down the ledges, after the two spiked husks.
the-lost-fleas|1|wish|The Lost Fleas|Accept from Mooshka at the caravan. Tracks all 30 fleas.
map-marrow|1|map|Map: The Marrow|Shakra, near the Mosshome entrance, 50 rosaries.
quill|1|key|Quill|Buy it from Shakra with your first map.
compass|1|tool-y|Compass|Shakra sells it for 70 rosaries wherever you meet her, later in Bellhart.
do-grindle|1|todo|Free Grindle|In the prison room on the east side of the Marrow.
straight-pin|1|tool-r|Straight Pin|On the table in Grindle's prison cell.
@ After you learn Silkspear in Mosshome
bell-beast|1|boss|Bell Beast|Strike the silk with Silkspear to wake it. Opens the Bellway fast travel network.
silk-heart-1|1|heart|Silk Heart 1|Beat the Bell Beast.
bellshrine-marrow|1|stop|Bellshrine: The Marrow|Ring it on your way through.
do-ride-home|1|todo|Ride the Bell Beast back to Bone Bottom|The Bellway behind the arena is open now.
flea-1-the-marrow|1|flea|Flea 1: The Marrow|High in the top right wall of the big room east of the Bellway.
memory-locket-2-the-marrow|1|locket|Memory Locket 2: The Marrow|North edge, near the flea. Beat the pilgrims guarding it.|CG
craftmetal-2-the-marrow|1|metal|Craftmetal 2: The Marrow|East of the middle bench, in a wall behind explosive patches.
@ Come back later
the-terrible-tyrant|1|wish|The Terrible Tyrant|On the Bone Bottom board after you get Cling Grip: beat the Skull Tyrant.|CG|m:Finish before Act 3 or the reward is lost.
tool-pouch-1|1|kit|Tool Pouch 1|Win the Straight Pin aiming challenge.
secret-marrow-kilik|1|secret|Passage by the spiked floor|Far left, above the spiked floor.|CG
secret-marrow-brute|1|secret|Skull Brute wall|On the right, just past the Kilik passage.|CG
secret-marrow-top-wall|1|secret|Wall above the Deep Docks passage|Climb the left wall to the top near Deep Docks, then go right.|CG
# Mosshome
map-mosslands|1|map|Map: Mosslands|Shakra, near the Mosslands entrance, 40 rosaries.
do-mosshome-lift|1|todo|Start the lift to Bone Bottom|The lever on the far left of Mosshome, past the rosaries.
silkspear|1|skill|Silkspear|Bound at the end of Mosshome.
mossberry-3|1|pick|Mossberry 3|Carried by an Aknid in the room below the Moss Druid's home.
druids-eye|1|tool-b|Druid's Eye|Talk to the Moss Druid at the far right of Mosshome and hand in your 3 Mossberries.
do-mosshome-lever|1|todo|Open the gate by the Moss Druid|Pull the lever beside his bench.
secret-mosshome-web|1|secret|Webbed alcove in Mosshome|Upper Mosshome, behind the thick web on the left.
secret-mosshome-commandment|1|secret|Hidden wall in Mosshome|By the giant pit, two floors above the Mosshome lift.
weaver-effigy-1|1|pick|Weaver Effigy 1|On a cliff by the big pit. Jump across from Mosshome.|CG,SS,DC
spool-fragment-1-bone-bottom|1|spool|Spool Fragment 1: Bone Bottom|Trap room east of the lift.
mossberry-4|1|pick|Mossberry 4|Carried by an Aknid above Bone Bottom.
# Hunter's March (optional, hard)
skarrgard|1|boss|Skarrgard|Guards the gate from the Marrow.
flea-2-hunters-march|1|flea|Flea 2: Hunter's March|Pogo up the red buds and take the left fork.
map-hunters-march|1|map|Map: Hunter's March|Shakra, after the ant arena, 70 rosaries.|DC
secret-trapped-bench|1|secret|Trapped bench switch|The bench room in Hunter's March.|DC
do-gilly|1|todo|Talk to Gilly|A young hunter in Hunter's March.
fractured-mask|1|tool-b|Fractured Mask|Mottled Skarr, 260 rosaries. Free in Act 3.
curveclaw|1|tool-r|Curveclaw|Mottled Skarr, 140 rosaries. Free in Act 3. Curvesickle upgrade shares the same 1%.
memory-locket-3-hunters-march|1|locket|Memory Locket 3: Hunter's March|On a body at the far right, just below the Chapel of the Beast entrance.|DC
savage-beastfly|1|boss|Savage Beastfly|Inside the Chapel of the Beast.|DC
beast-crest|1|crest|Beast Crest|Chapel of the Beast, guarded by the Savage Beastfly.|DC
@ Small pickups (spots are on the map)
small-n01|1|pick|Rosary Necklace|Spot marked on the map.
# Deep Docks
map-deep-docks|1|map|Map: Deep Docks|Shakra, straight after the entrance, 50 rosaries.
bellway-deep-docks|1|stop|Bellway: Deep Docks|50 rosaries.
flea-3-deep-docks-lava|1|flea|Flea 3: Deep Docks lava|Break the wall left of the Bellway, then go past the lava falls.
secret-docks-ledge|1|secret|Room off the left ledge|Before you ride the platform down, on the ledge to the left.
secret-docks-tablet|1|secret|Lore tablet room|Near the bottom, off the right path.
do-forge-daughter|1|todo|Meet the Forge Daughter and Ballow|In the workshop in the middle of Deep Docks.
crafting-kit-1|1|kit|Crafting Kit 1|Forge Daughter, 180 rosaries.
sting-shard|1|tool-r|Sting Shard|Forge Daughter, 140 rosaries + 1 Craftmetal.
magma-bell|1|tool-b|Magma Bell|Forge Daughter, 110 rosaries + 1 Craftmetal.
spool-fragment-2-near-forge-daughter|1|spool|Spool Fragment 2: near Forge Daughter|Platforming section close to the Forge Daughter.
secret-docks-skarr|1|secret|Room opposite the spikes|After the Skarr fight, down the hole on the left path.
swift-step|1|abil|Swift Step|Dash. Reached by playing through Deep Docks.
flea-4-deep-docks-jar|1|flea|Flea 4: Deep Docks jar|One room right of the first bench.|SS
flintslate|1|tool-r|Flintslate|Southeast Deep Docks.|SS
lace-deep-docks|1|boss|Lace (Deep Docks)|First Lace fight.
do-docks-gate|1|todo|Open the gate to Far Fields|Hit the lever past Lace.
bellshrine-deep-docks|1|stop|Bellshrine: Deep Docks|Just past Lace.
@ Come back later
mask-shard-2-deep-docks|1|mask|Mask Shard 2: Deep Docks|Above the westernmost bench.|CG
craftmetal-3-deep-docks|1|metal|Craftmetal 3: Deep Docks|Chest at the bottom behind the Simple Key door.|KEY
flea-5-deep-docks-locked-door|2|flea|Flea 5: Deep Docks locked door|Behind the Simple Key door below the Forge Daughter's shop.|CL,KEY
spool-fragment-3-southeast-docks|2|spool|Spool Fragment 3: southeast Docks|Platforming section in the southeast.|CL,CG
forebrothers|2|boss|Forebrothers Signis and Gron|At the entrance to the Diving Bell.
memory-locket-4-deep-docks|2|locket|Memory Locket 4: Deep Docks|Break the wall west of the Diving Bell and follow the lava tunnel down.|CL
silkeater-deep-docks|2|pick|Silkeater: Deep Docks|Room southeast of the steam room bench.
@ Small pickups (spots are on the map)
small-s02|1|pick|Shard Bundle|Spot marked on the map.
small-b01|1|pick|Beast Shard|Spot marked on the map.
# Far Fields
bellway-far-fields|1|stop|Bellway: Far Fields|Along the top platforms of the main stretch, 50 rosaries.
map-far-fields|1|map|Map: Far Fields|Shakra, in an alcove of the tall central room, 50 rosaries.
warding-bell|1|tool-b|Warding Bell|Bottom of the central room.
secret-fields-barrel|1|secret|Path behind the barrel|On the left platforms.
secret-fields-wall|1|secret|Bulging stone wall|On the right side of Far Fields.
do-seamstress|1|todo|Talk to the Seamstress|Accept Flexile Spines, then collect 25 Spine Cores from the Hokers nearby.
drifters-cloak|1|move|Drifter's Cloak|Flexile Spines wish: 25 Spine Cores to the Seamstress. Worth 0%, but required. Mandatory for Silk and Soul.
mask-shard-3-above-the-seamstress|1|mask|Mask Shard 3: above the Seamstress|Ride the updraft above her home.|DC
bone-scroll-1|1|pick|Bone Scroll 1|Hidden east of the Seamstress's house.
fourth-chorus|1|boss|Fourth Chorus|Guards the way through Far Fields.
flea-6-far-fields-cave|1|flea|Flea 6: Far Fields cave|Dark cave high on the left of the windy middle room. Ant ambush.|DC
do-pilgrims-rest|1|todo|Pay your way into Pilgrim's Rest|30 rosaries at the door, then talk to Mort.
weighted-belt|1|tool-y|Weighted Belt|Mort at Pilgrim's Rest, 160 rosaries.
tool-pouch-2|1|kit|Tool Pouch 2|Mort at Pilgrim's Rest, 220 rosaries. Grindle has it in Act 3.
memory-locket-5-mort|1|locket|Memory Locket 5: Mort|Pilgrim's Rest, 150 rosaries. Grindle later sells it for 250.
@ Come back later
flea-7-far-fields-bellway|1|flea|Flea 7: Far Fields Bellway|Hidden path under the left platform at the Bellway. Wall grip and grapple help.|DC,CG
silkspeed-anklets|1|tool-y|Silkspeed Anklets|Weavenest Cindril, behind a Needolin door.|ND,SS
secret-cindril-under|1|secret|Beneath Weavenest Cindril|Run the light-up floor again with Silkspeed Anklets and Flea Brew to open a trapdoor.|ND,SS
mask-shard-4-skull-cavern|2|mask|Mask Shard 4: Skull Cavern|The cavern has no ground to stand on in its arena.|CL,DC
@ Small pickups (spots are on the map)
small-r01|1|pick|Rosary String|Spot marked on the map.
# Greymoor
map-greymoor|1|map|Map: Greymoor|Shakra, east of the Far Fields entrance, 70 rosaries.|DC
secret-greymoor-scroll|1|secret|Bone Scroll nook|West of the start of Greymoor, past the Rosary String shrine.
flea-brew|1|tool-r|Flea Brew|Return 5 fleas; the caravan moves here and Grishkin hands it over.
thread-storm|1|skill|Thread Storm|Clear the Craw gauntlet, then pogo up outside.
threefold-pin|1|tool-r|Threefold Pin|Secret room high above the Craw house. Activate the bouncing platforms.
flea-8-greymoor-east|1|flea|Flea 8: Greymoor east|Above the balloons, past the house on the east side.
do-halfway-home|1|todo|Stop at Halfway Home|Talk to Creige at the bar and rest at the bench.
bugs-of-pharloom|1|wish|Bugs of Pharloom (accept it)|Nuu at Halfway Home.
bellway-greymoor|1|stop|Bellway: Greymoor|Under Halfway Home, 80 rosaries.
secret-greymoor-tunnel-1|1|secret|Tunnel wall 1: Mitemother|In the tunnels west of the Bellway, on the way down.
secret-greymoor-tunnel-2|1|secret|Tunnel wall 2: rosaries|Lowest floor of the same tunnels, past a Mite.
memory-locket-7-greymoor-tunnels|1|locket|Memory Locket 7: Greymoor tunnels|Break a wall near the Bellway and search the dark tunnels.
secret-greymoor-tunnel-3|1|secret|Tunnel wall 3: lore|Top platform near the lever, at the end of the tunnels.
do-garmond|1|todo|Talk to Garmond and Zaza|In the tunnels on the way to the Chapel of the Reaper.
reaper-crest|1|crest|Reaper Crest|Chapel of the Reaper, after its arena.
moorwing|1|boss|Moorwing|Blocks the way out toward Bellhart.
bellshrine-greymoor|1|stop|Bellshrine: Greymoor|East side, a little above Shakra and her bench.
@ Come back later
crafting-kit-2|1|kit|Crafting Kit 2|Crawbug Clearing wish at Halfway Home, offered after Widow: 25 Ragpelts. Mandatory for Silk and Soul.
flea-9-kratt|1|flea|Flea 9: Kratt|End of the first doorway by the Halfway Home lift.|CG
spool-fragment-4-greymoor|1|spool|Spool Fragment 4: Greymoor|Near the Sinner's Road shortcut.|CG
secret-greymoor-shardillard|1|secret|Corner wall with a Shardillard|Above the wall climb on the left, near Spool Fragment 4.|CG
pimpillo|1|tool-r|Pimpillo|Crafted at the bench above Yarnaby's tower, 1 Craftmetal.|CG
silkeater-greymoor|1|pick|Silkeater: Greymoor|Top of the tower west of Halfway Home.|CG
memory-locket-6-halfway-home|2|locket|Memory Locket 6: Halfway Home|Hidden room off the upper left ledge.|FC
flea-10-greymoor-dome|2|flea|Flea 10: Greymoor dome|Top of the first tower on the right, via the fans.|FC
vintage-nectar|2|key|Vintage Nectar|Creige at Halfway Home, 480 rosaries, then clear his cellar.
tool-pouch-3|1|kit|Tool Pouch 3|Bugs of Pharloom wish from Nuu at Halfway Home: log 100 species in the journal.
@ Small pickups (spots are on the map)
small-f07|1|pick|Frayed Rosary String 1|Spot marked on the map.
small-f08|1|pick|Frayed Rosary String 2|Spot marked on the map.
small-f09|1|pick|Frayed Rosary String 3|Spot marked on the map.
small-s03|1|pick|Shard Bundle 1|Spot marked on the map.
small-s04|1|pick|Shard Bundle 2|Spot marked on the map.
# Shellwood
do-bellhart-pass|1|todo|Cross silk-bound Bellhart|Walk through the frozen town to reach Shellwood.
string-shellwood|1|pick|Frayed Rosary String: Shellwood|Near the entrance from Bellhart.
longpin|1|tool-r|Longpin|Hidden behind the pink wasp nest.
bellway-shellwood|1|stop|Bellway: Shellwood|60 rosaries.
map-shellwood|1|map|Map: Shellwood|Shakra, near the central room with white flowers, 70 rosaries.
flea-12-shellwood-vines|1|flea|Flea 12: Shellwood vines|Thorny vine room next to Shakra, at the bottom.
rite-of-the-pollip|1|wish|Rite of the Pollip (accept it)|Talk to Greyroot.
pollip-heart-1|1|pick|Pollip Heart 1|East of Greyroot, at the top right.
pollip-heart-2|1|pick|Pollip Heart 2|Upper Shellwood, across the bouncing flower buds.
mask-shard-6-shellwood|1|mask|Mask Shard 6: Shellwood|Behind a breakable wall, past the flower platforming.
sister-splinter|1|boss|Sister Splinter|Guards Cling Grip.
cling-grip|1|abil|Cling Grip|Beat Sister Splinter. Opens a huge part of the map, so revisit earlier areas.
pollip-heart-3|1|pick|Pollip Heart 3|Below the first platform after Sister Splinter.
pollip-heart-4|1|pick|Pollip Heart 4|Up the wall with purple flowers.|CG
secret-shellwood-nest|1|secret|Path behind a wasp nest|On the left, in the area past Sister Splinter.|CG
pollip-heart-5|1|pick|Pollip Heart 5|On the hidden path behind that wasp nest.|CG
secret-shellwood-vines|1|secret|Room behind the vines|Vines on a left wall, reached from upper Bellhart.|CG
pollip-heart-6|1|pick|Pollip Heart 6|In that hidden room behind the vines.|CG
pollip-pouch|1|tool-b|Pollip Pouch|Rite of the Pollip wish from Greyroot: 6 Pollip Hearts.
bellshrine-shellwood|1|stop|Bellshrine: Shellwood|Ring it before you head back to Bellhart.
@ Come back later
rite-of-rebirth|2|wish|Rite of Rebirth|From Greyroot, once you have the Pollip Pouch. It curses Hornet and starts the Witch Crest chain.||m:For the Twisted Child ending, beat Grand Mother Silk while cursed, before the cure. The curse cannot be reapplied.
witch-crest|2|crest|Witch Crest|While cursed, see Yarnaby in Greymoor for Infestation Operation (160 rosaries of Steel Spines). Do this in Act 2; reports on late access vary.
weaver-effigy-3|2|pick|Weaver Effigy 3|East from the entrance to the Chapel of the Witch.
@ Small pickups (spots are on the map)
small-r02|1|pick|Rosary String 1|Spot marked on the map.
small-r03|1|pick|Rosary String 2|Spot marked on the map.
small-s12|1|pick|Shard Bundle|Spot marked on the map.|CG
# Bellhart
secret-bellhart-slide|1|secret|Wall past the slide|Slide down by the spikes and jump right.
flea-11-bellhart|1|flea|Flea 11: Bellhart|Bell corridor entrance, behind the far right wall.|CG
secret-bellhart-shellwood|1|secret|Shortcut to Shellwood|On the left, by the drop to Widow.
widow|1|boss|Widow|Frees Bellhart and opens its shops.|CG
do-frey-pavo|1|todo|Meet Frey, Pavo and Plinney|Talk to everyone in Bellhart once Widow is gone.
needolin|1|abil|Needolin|Beat Widow.|CG
bellshrine-bellhart|1|stop|Bellshrine: Bellhart|In town, after Widow.
sharpened-needle|1|needle|Sharpened Needle|Free from Pinmaster Plinney after Widow.
map-bellhart|1|map|Map: Bellhart|Shakra, above the shops, 40 rosaries.
memory-locket-8-frey|1|locket|Memory Locket 8: Frey|Bellhart shop, 330 rosaries.
bellway-bellhart|1|stop|Bellway: Bellhart|80 rosaries.
secret-bellhart-hermit|1|secret|Crumbling block to the Bell Hermit|Above the path in the tunnels beside the Bellway.
do-bell-hermit|1|todo|Talk to the Bell Hermit|Up in the tunnels beside the Bellway.
my-missing-courier|1|wish|My Missing Courier|Frey in Bellhart: rescue Tipp. Unlocks more shop stock.
do-tipp|1|todo|Find Tipp above Bone Bottom|On a ledge in the tall mossy shaft below Shellwood. Beat the bugs around him.
spool-fragment-5-first-courier|1|spool|Spool Fragment 5: First Courier|Frey's shop, once My Missing Courier is done.
multibinder|1|tool-b|Multibinder|Frey's shop after My Missing Courier, 880 rosaries.
silver-bells|1|wish|Silver Bells|Bellhart board, after Widow: collect 8 Silver Bells. Counts toward Silk and Soul.
do-scrounge|1|todo|Sell relics to Scrounge|Relic buyer in Bellhart.
restoration-of-bellhart|1|wish|Restoration of Bellhart|Bellhart board, after Plinney sharpens your needle and you sell a relic: 250 rosaries.
bellharts-glory|2|wish|Bellhart's Glory|Bellhart board, after the Restoration: 400 rosaries. Needed for the Bellhome and Silk and Soul.
do-bellhome|2|todo|Claim your Bellhome|Talk to Pavo after Bellhart's Glory.
@ Come back later
my-missing-brother|2|wish|My Missing Brother|Tipp in Bellhart, after My Missing Courier and once you have met the Caretaker in the Citadel.
do-pill|2|todo|Find Pill in Sinner's Road|The room with the hanging cages. Beat the guards around him.
pilgrims-rest-supplies|2|wish|Pilgrim's Rest Supplies|Courier delivery. Half a Silk and Soul point.||m:Gone in Act 3.
bone-bottom-supplies|2|wish|Bone Bottom Supplies|Tipp and Pill: deliver to Flick in Bone Bottom.||m:Replaced by the Survivor's Camp delivery in Act 3.
queens-egg|2|wish|Queen's Egg|Tipp and Pill: deliver to Styx in Sinner's Road.
songclave-supplies|2|wish|Songclave Supplies|Tipp and Pill: deliver to the Caretaker in Songclave.
fleatopia-supplies|2|wish|Fleatopia Supplies|Tipp and Pill: deliver to Mooshka in Fleatopia.
liquid-lacquer|2|wish|Liquid Lacquer|Tipp and Pill: deliver to the Mask Maker on Mount Fay.|FC
couriers-rasher|2|key|Courier's Rasher|From Tipp and Pill, once My Missing Brother is done.
hivesteel-needle|2|needle|Hivesteel Needle|Great Taste of Pharloom wish (feed the Grand Gourmand) gives the second Pale Oil. Take it to Plinney with some rosaries. Not possible while cursed.
# Weavenest Atla
do-atla-door|1|todo|Open Weavenest Atla|Play the Needolin at the door on the east side of Moss Grotto.|ND
secret-atla-eva|1|secret|Wall to Eva|Bottom level, on the right after the machine drops you.|ND
sylphsong-bind-eva|2|abil|Sylphsong (bind Eva)|Talk to Eva now, then come back each time you add Crests and slots. The last step takes 6 Crests and about 17 spent Memory Lockets.
map-weavenest-atla|1|map|Map: Weavenest Atla|Inside one of the machines here.|ND
secret-atla-vines|1|secret|Corridor behind the vines|Lower east side, past the pond near the bench.|ND
mossberry-6|1|pick|Mossberry 6|In that vine room west of the bench.|ND
spool-fragment-7-weavenest-atla|1|spool|Spool Fragment 7: Weavenest Atla|West exit of the elevator shaft.|ND,CG
weavelight|1|tool-b|Weavelight|Beat the pair of Moss Mothers west of the bench.|ND
rune-harp-atla|1|pick|Rune Harp|East of the lift shaft.|ND,CG
mask-shard-10-weavenest-atla|1|mask|Mask Shard 10: Weavenest Atla|East exit of the elevator shaft.|ND
@ Come back later
snare-setter|2|key|Snare Setter|West of the lift shaft. Counts 0%, but Silk and Soul needs it.|FC
# Wormways (optional)
dead-bugs-purse|1|tool-y|Dead Bug's Purse|On a corpse near the northern entrance. Becomes Shell Satchel in Steel Soul.
map-wormways|1|map|Map: Wormways|Shakra, near the Shellwood entrance, 70 rosaries.
flea-13-wormways|1|flea|Flea 13: Wormways|Above the locked door. Kill the flying enemy holding it.
mask-shard-7-wormways|1|mask|Mask Shard 7: Wormways|Behind a breakable wall in the south.
do-zylotol|1|todo|Talk to Zylotol|The alchemist beside the Wormways bench.
plasmium-phial|1|tool-r|Plasmium Phial|Alchemist's Assistant wish from Zylotol.
memory-locket-9-wormways|1|locket|Memory Locket 9: Wormways|End of the Plasmium tunnels, past a Simple Key door.|CG,KEY
secret-wormways-bonegrave|1|secret|Way through to Bonegrave|From the second Plasmium area, go left and drop to the bottom.
@ Come back later
sharpdart|2|skill|Sharpdart|Weavenest Karn.|ND,CL
@ Small pickups (spots are on the map)
small-f11|1|pick|Frayed Rosary String|Spot marked on the map.|CG
# Sinner's Road (optional)
string-sinners|1|pick|Frayed Rosary String: Sinner's Road|Near the start of the road.
barbed-bracelet|1|tool-y|Barbed Bracelet|On a corpse in the pit at the end of the first road.
tacks|1|tool-r|Tacks|Roach Guts wish from Crull and Benjin: 10 guts. In Act 3, take them from the hut floor instead.
map-sinners-road|1|map|Map: Sinner's Road|Shakra, near the broken bench, 90 rosaries.
flea-14-sinners-road|1|flea|Flea 14: Sinner's Road|Caged with roaches, through a door on the east side.|CG
simple-key-2-roachkeeper|1|key|Simple Key 2: Roachkeeper|Dropped by the Roachkeeper.
do-green-prince|1|todo|Free the Green Prince|Open his cell with a Simple Key.|KEY
do-styx|1|todo|Meet Styx|Below Sinner's Road.
secret-sinners-trapdoor|1|secret|Trapdoor shortcut|The left trapdoor, after you get the Simple Key here.
secret-sinners-mist|1|secret|Hidden way to the Mist|Top left, above the Roachkeeper's platform.|CG
@ Come back later
disgraced-chef-lugoli|2|boss|Disgraced Chef Lugoli|End of Sinner's Road.|FC
@ Small pickups (spots are on the map)
small-s08|1|pick|Shard Bundle|Spot marked on the map.
# Blasted Steps
memory-locket-10-blasted-steps|1|locket|Memory Locket 10: Blasted Steps|In the room above the first bench.|CG
map-blasted-steps|1|map|Map: Blasted Steps|Shakra, right side of the central room, 40 rosaries.
secret-steps-silkeater|1|secret|Silkeater room|Below the pilgrims' platform, right of a ledge with a sack of rosaries.
flea-15-blasted-steps|1|flea|Flea 15: Blasted Steps|Top left of a tall spiked room past the Bellway.|CG
secret-steps-beast|1|secret|Hidden drop above the signboard|From Flea 15's area, right of the ledge above the signboard.|CG,DC
magnetite-dice|1|tool-y|Magnetite Dice|Win the dice game with Lumble. In Act 3 Grindle sells them for 300.
bellway-blasted-steps|1|stop|Bellway: Blasted Steps|Near the very top of the area, 80 rosaries.
great-conchflies|1|boss|Great Conchflies|On the way to Pinstress.
needle-strike|1|abil|Needle Strike|Taught by Pinstress in her house.
crafting-kit-3|2|kit|Crafting Kit 3|Grindle, 700 rosaries.|FC,CG
spool-fragment-6-grindle|2|spool|Spool Fragment 6: Grindle|Grindle, 680 rosaries.|FC,CG
thiefs-mark|2|tool-y|Thief's Mark|Grindle, 350 rosaries.|FC,CG
snitch-pick|2|tool-b|Snitch Pick|Grindle, 740 rosaries.|FC,CG
psalm-cylinder-grindle|2|pick|Psalm Cylinder: Grindle|Sold by Grindle, 240 rosaries.|FC,CG
craftmetal-5-blasted-steps|1|metal|Craftmetal 5: Blasted Steps|Drop through a hole on the east side of the room before the Last Judge.
do-five-bells|1|todo|Check your five bells|Marrow, Deep Docks, Greymoor, Shellwood and Bellhart must all be rung.
last-judge|1|boss|Last Judge|Guards the Citadel. Beating it opens Act 2.
map-grand-gate|1|map|Map: Grand Gate|Sold near the Last Judge's arena, 40 rosaries.
@ Come back later
mask-shard-9-blasted-steps|2|mask|Mask Shard 9: Blasted Steps|Hidden jump on the west border. Silk Soar also works.|CL,FC
@ Small pickups (spots are on the map)
small-f06|1|pick|Frayed Rosary String|Spot marked on the map.
# Grand Gate and Underworks
spool-fragment-18-mooshkas-gift|2|spool|Spool Fragment 18: Mooshka's gift|From Mooshka at the Grand Gate, after the Last Judge. The wiki says 12 fleas, other guides say 14.
spool-fragment-11-grand-gate|2|spool|Spool Fragment 11: Grand Gate|Moving platform challenge.|CG
map-underworks|2|map|Map: Underworks|Near the first tall room.
delvers-drill|2|tool-r|Delver's Drill|South of the Grand Gate lift.
secret-underworks-scroll|2|secret|Drapelord's corner|Middle area, west side.
flea-17-underworks-lava|2|flea|Flea 17: Underworks lava|Left door of the lava chamber, past the exploding bugs.|FC
craftmetal-6-underworks|2|metal|Craftmetal 6: Underworks|Tunnel at the eastern end, directly south of where you get Clawline.
clawline|2|abil|Clawline|Clear the Cauldron.
ventrica-underworks|2|stop|Ventrica: Underworks|Left of the Cauldron, 80 rosaries.
secret-underworks-bundle|2|secret|Undercrank's store|Past the Undercrank fight.|CL
cogwork-wheel|2|tool-r|Cogwork Wheel|Twelfth Architect, 360 rosaries + 1 Craftmetal.|CL
sawtooth-circlet|2|tool-b|Sawtooth Circlet|Twelfth Architect, 230 rosaries + 1 Craftmetal.|CL
scuttlebrace|2|tool-y|Scuttlebrace|Twelfth Architect, 140 rosaries + 1 Craftmetal.|CL
crafting-kit-4|2|kit|Crafting Kit 4|Twelfth Architect, 450 rosaries.|CL
architect-crest|2|crest|Architect Crest|Chapel near the Twelfth Architect. The door asks for 25 tools and 110 rosaries.|CL
secret-underworks-lore|2|secret|Needolin memory room|Just past the Architect Crest chapel.|ND
memory-locket-12-underworks|2|locket|Memory Locket 12: Underworks|Through a false ceiling above the confession benches.
spool-fragment-8-cauldron|2|spool|Spool Fragment 8: Cauldron|West of the Cauldron.|CG
spool-fragment-9-confession-pit|2|spool|Spool Fragment 9: confession pit|Pit near the lift to Trobbio's arena, 300 rosaries.
secret-underworks-string|2|secret|Wall on the way to the Choral Chambers|Top path, right of the second climb.
@ Come back later
flea-18-underworks-west|2|flea|Flea 18: Underworks west|Reached from Wisp Thicket through a trapdoor switch.|CG,FC
@ Small pickups (spots are on the map)
small-f16|2|pick|Frayed Rosary String 1|Spot marked on the map.
small-f17|2|pick|Frayed Rosary String 2|Spot marked on the map.
small-s05|2|pick|Shard Bundle 1|Spot marked on the map.|CL
small-s06|2|pick|Shard Bundle 2|Spot marked on the map.
small-s07|2|pick|Shard Bundle 3|Spot marked on the map.
# Choral Chambers
bellway-grand|2|stop|Bellway: Grand Bellway|Pay the toll at the station.
map-choral-chambers|2|map|Map: Choral Chambers|Sold near the Ventrica lift, 70 rosaries.
the-threefold-song|2|wish|The Threefold song|Accept it here. You then need the three Citadel melodies: Vaultkeeper's (Whispering Vaults), Conductor's (High Halls) and Architect's (top of the Cogwork Core).
ventrica-choral|2|stop|Ventrica: Choral Chambers|Behind the barred gate near the left entrance, 80 rosaries.
ventrica-grand-bellway|2|stop|Ventrica: Grand Bellway|Right of the Bellway station, 80 rosaries.
great-taste|2|wish|Great Taste of Pharloom (accept it)|Loyal Mergwin, in the dining room on the west side.
cogheart-choral|2|key|Cogheart Piece: Choral Chambers|Bell puzzle room on the west side.
secret-spa|2|secret|Way into the Citadel Spa|Upper left, past the bench.
flea-19-choral-chambers-cage|2|flea|Flea 19: Choral Chambers cage|End of a spiked hallway.
flea-20-choral-chambers-saws|2|flea|Flea 20: Choral Chambers saws|Above the sawblade room. Blow up the floor to get in.
silkeater-choral-1|2|pick|Silkeater: west of the Grand Bellway|Up a narrow path past the gauntlet.
silkeater-choral-2|2|pick|Silkeater: near the Grand Gourmand|East of the Gourmand's dining room.
secret-glass-shortcut|2|secret|Glass shortcut|By a ledge on the left side.
secret-glass-room|2|secret|Empty glass room|On the right side, behind a pane of glass.
white-key|2|key|White Key|By the First Shrine, on the right. A second one lies on a body below.
@ Come back later
memory-locket-13-grand-bellway|2|locket|Memory Locket 13: Grand Bellway|From the eastern Underworks, after beating Phantom or Trobbio.
@ Small pickups (spots are on the map)
small-n02|2|pick|Rosary Necklace 1|Spot marked on the map.
small-n03|2|pick|Rosary Necklace 2|Spot marked on the map.
small-h02|2|pick|Heavy Rosary Necklace 1|Spot marked on the map.
small-h04|2|pick|Heavy Rosary Necklace 2|Spot marked on the map.
# First Shrine and Songclave
bellshrine-first-shrine|2|stop|First Shrine|Ring the bell at the top right of the Choral Chambers.
do-songclave|2|todo|Read the Songclave board|Talk to Sherma and the Caretaker once people have moved in.
ventrica-songclave|2|stop|Ventrica: Songclave|Top right cave of the Choral Chambers, 80 rosaries.
the-wandering-merchant|2|wish|The Wandering Merchant|Rescue Jubilana. Opens her Songclave shop.
simple-key-4-jubilana|2|key|Simple Key 4: Jubilana|Comes with The Wandering Merchant.
mask-shard-11-jubilana|2|mask|Mask Shard 11: Jubilana|Songclave shop, 750 rosaries.
ascendants-grip|2|tool-y|Ascendant's Grip|Jubilana, 350 rosaries.
spool-extender|2|tool-b|Spool Extender|Jubilana, 720 rosaries.
mask-shard-5-savage-beastfly|1|mask|Mask Shard 5: Savage Beastfly|Savage Beastfly wish at Bellhart, after Fourth Chorus and Songclave. The rematch is in the Fourth Chorus arena.
building-up-songclave|2|wish|Building Up Songclave|Songclave board, after the First Shrine bell: 300 rosaries.
fine-pins|2|wish|Fine Pins|Songclave board, after the First Shrine bell: 12 pins. Silk and Soul point.
cloaks-of-the-choir|2|wish|Cloaks of the Choir|Songclave board, after Building Up and Fine Pins: 16 Choir Cloaks. Silk and Soul point.
@ Come back later
spool-fragment-12-balm-for-the-wounded|2|spool|Spool Fragment 12: Balm for the Wounded|Sherma's wish in Songclave, after Building Up and one more wish. Mandatory for Silk and Soul.
strengthening-songclave|2|wish|Strengthening Songclave|Songclave board, after Building Up and three more wishes: 500 rosaries. Mandatory for Silk and Soul.
garmond-duel|2|boss|Garmond and Zaza (friendly duel)|On the surface, east of the Choral Chambers.
spool-fragment-10-jubilana|2|spool|Spool Fragment 10: Jubilana|Songclave shop, 500 rosaries, after The Lost Merchant.
choral-commandment-songclave|2|pick|Choral Commandment: Jubilana|Songclave shop, 180 rosaries, after The Lost Merchant.
spider-strings|2|tool-y|Spider Strings|Jubilana, 320 rosaries, after The Lost Merchant.
craftmetal-7-jubilana|2|metal|Craftmetal 7: Jubilana|Songclave shop, after The Lost Merchant.
# Whiteward
map-whiteward|2|map|Map: Whiteward|Right of the lift shaft, 70 rosaries.
choral-commandment-whiteward|2|pick|Choral Commandment|West of the lift shaft, at the end of a narrow path.
spool-fragment-13-whiteward|2|spool|Spool Fragment 13: Whiteward|Below the main lift.
silkeater-whiteward|2|pick|Silkeater: Whiteward|Right corner, behind a breakable wall.
injector-band|2|tool-b|Injector Band|On a shelf, tucked away before the drop to the Underworks.
surgeons-key|2|key|Surgeon's Key|Secret room above the furnace.|CL
the-unravelled|2|boss|The Unravelled|Bottom of Whiteward. The White Key opens the area.
silk-heart-2|2|heart|Silk Heart 2|Beat The Unravelled.
psalm-cylinder-unravelled|2|pick|Psalm Cylinder: past The Unravelled|Behind a secret wall beyond the arena, toward the Underworks.
# Cogwork Core
map-cogwork-core|2|map|Map: Cogwork Core|In the central bench room.|CG
cogwork-dancers|2|boss|Cogwork Dancers|Main Citadel boss.
mask-shard-12-cogwork-core|2|mask|Mask Shard 12: Cogwork Core|Win the arena on the west side.
spool-fragment-14-cogwork-core|2|spool|Spool Fragment 14: Cogwork Core|Southeast. A cogwork bug blocks the lever.
@ Come back later
do-sentinel|2|todo|Wake the Second Sentinel|Give the Cogheart to the sleeping automaton in the Cogwork Core.
architects-melody|2|key|Architect's Melody|Top of the Cogwork Core, after the pillar puzzle.|CL,ND
do-cradle-lift|2|todo|Open the lift to the Cradle|Play the full song in the middle of the Cogwork Core.|ND
@ Small pickups (spots are on the map)
small-s10|2|pick|Shard Bundle|Spot marked on the map.|FC
# Whispering Vaults
map-whispering-vaults|2|map|Map: Whispering Vaults|Machine at the top left, 70 rosaries.
secret-vaults-silkeater|2|secret|Lampbearer ledge|Below the Songclave shortcut.
do-cardinius|2|todo|Talk to Vaultkeeper Cardinius|In his den in the Whispering Vaults.
psalm-cylinder-cardinius|2|pick|Psalm Cylinder: Cardinius's lair|Right of Vaultkeeper Cardinius.
flea-21-vaults-block-puzzle|2|flea|Flea 21: Vaults block puzzle|Top right corner of the largest chamber.|CG
pinmasters-oil|2|wish|Pinmaster's Oil|Speak to Plinney BEFORE collecting any Pale Oil so the wish appears.||m:Handing him oil without accepting the wish can skip it, costing a Silk and Soul point.
shining-needle|2|needle|Shining Needle|Pale Oil sits at the west edge of the Vaults. Take it to Plinney. Accept Pinmaster's Oil first, right above.
memory-locket-14-whispering-vaults|2|locket|Memory Locket 14: Whispering Vaults|Hidden room below the exit to the outside area.
mask-shard-13-whispering-vaults|2|mask|Mask Shard 13: Whispering Vaults|Box puzzle in the east.|CG
secret-vaults-isamor|2|secret|Path behind the bench|By the bench near the Sacred Cylinder.
secret-vaults-bundle|2|secret|Top right ledge|Reached from the hanging platforms.
cogheart-vaults|2|key|Cogheart Piece: Whispering Vaults|Bell puzzle room at the bottom left of the central part.
trobbio|2|boss|Trobbio|On the stage.
claw-mirror|2|tool-b|Claw Mirror|Beat Trobbio. The Act 3 rematch upgrades it (same 1%).
sacred-cylinder|2|key|Sacred Cylinder|East side, behind a pressure plate.
vaultkeepers-melody|2|key|Vaultkeeper's Melody|Give Cardinius the Sacred Cylinder, then play the Needolin.|ND
@ Come back later
flea-22-outside-songclave|2|flea|Flea 22: outside Songclave|Hidden path through spikes and sawblades.|CL,CG,FC
psalm-cylinder-surface|2|pick|Psalm Cylinder: outside Songclave|At the end of the outdoor section behind Songclave.|FC
secret-bile-bud|2|secret|Twisted Bud chamber|Entered from the Whispering Vaults, not from Bilewater.|DC,FC,CL
@ Small pickups (spots are on the map)
small-h01|2|pick|Heavy Rosary Necklace|Spot marked on the map.
# Mount Fay
bellway-slab|2|stop|Bellway: The Slab|Pay the toll at the station.
map-mount-fay|2|map|Map: Mount Fay|Shakra, after the first jump sequence, 40 rosaries.
memory-crystal|2|tool-b|Memory Crystal|Ice room near the west bench.
secret-fay-workshop|2|secret|Hidden workshop bench|Below the peak.|CL
faydown-cloak|2|move|Faydown Cloak|Double jump, at the top of the climb. Worth 0%, but dozens of pickups need it.|CL,SS,ND,DC
do-mask-maker|2|todo|Talk to the Mask Maker|Near the peak, on the northwest side.|FC
flea-26-mount-fay|2|flea|Flea 26: Mount Fay|Hidden top left room of the icy water room.|CG,FC
mask-shard-15-mount-fay|2|mask|Mask Shard 15: Mount Fay|Floating near the west bench.|FC
# High Halls
spool-fragment-15-high-halls|2|spool|Spool Fragment 15: High Halls|Platforming in the first tower.|FC,CL
secret-halls-psalm|2|secret|Wall in the grapple section|In the part of High Halls with the Clawline rings.|CL
cogfly|2|tool-r|Cogfly|Workbench beside the updraft section, 1 Craftmetal.|DC
map-high-halls|2|map|Map: High Halls|At the far end, near the shortcut, 70 rosaries.
ventrica-high-halls|2|stop|Ventrica: High Halls|Right side, next to the bench, 80 rosaries.|CL
conductors-melody|2|key|Conductor's Melody|Clear the big arena, then play for Conductor Ballador.|ND
@ Come back later
rosary-cannon|2|tool-r|Rosary Cannon|Locked room before the arena.|KEY
second-sentinel|2|boss|Second Sentinel|Final Audience wish. The duel is above the High Halls bench.
reserve-bind|2|tool-b|Reserve Bind|Final Audience wish: finish it by beating the Second Sentinel.
@ Small pickups (spots are on the map)
small-f19|2|pick|Frayed Rosary String|Spot marked on the map.
# Memorium
map-memorium|2|map|Map: Memorium|Machine at the right edge.
mossberry-7|2|pick|Mossberry 7|Left room, past the sleeping Marrowmaw.
cogheart-memorium|2|key|Cogheart Piece: Memorium|First small room on the right, after the long corridor.|FC
memory-locket-15-memorium|2|locket|Memory Locket 15: Memorium|Third floor, past the shooting flowers.|FC
spool-fragment-16-memorium|2|spool|Spool Fragment 16: Memorium|Platforming in the west room.|FC,CL
ventrica-memorium|2|stop|Ventrica: Memorium|Top left, 80 rosaries.|FC
voltvessels|2|tool-r|Voltvessels|Hidden room with electric enemies, near the giant flea.
materium|2|key|Materium|Third entrance on the right, where the Voltvessels are.
flea-23-huge-flea|2|flea|Flea 23: Huge Flea|Caged near the top. It fights you once freed; hit it until it calms down.|FC
the-lost-merchant|2|wish|The Lost Merchant|Songclave board, after five Songclave wishes: find Jubilana again, in Memorium.|FC
secret-memorium-ducts|2|secret|Back door to the Putrified Ducts|Leave through the hidden door and go to the far right end.|FC
@ Small pickups (spots are on the map)
small-s11|2|pick|Shard Bundle|Spot marked on the map.
# Putrified Ducts and Fleatopia
map-putrified-ducts|2|map|Map: Putrified Ducts|Left of the Bellway. Let a Barnak's tongue lift you.
bellway-putrified-ducts|2|stop|Bellway: Putrified Ducts|Pay the toll at the station.
wreath-of-purity|2|tool-b|Wreath of Purity|Hidden room east of the Bellway.|FC,CL
longclaw|2|tool-b|Longclaw|Broodfeast wish from the Huntress. Feeding the Runt instead also pays out.
flea-30-vog|2|flea|Flea 30: Vog|Flea hunter near the Huntress's house, reached via the plants.
craftmetal-8-putrified-ducts|2|metal|Craftmetal 8: Putrified Ducts|Far eastern end of the Pale Lake.
do-pale-lake|2|todo|Find the Pale Lake|Follow the Ducts all the way east.
key-of-apostate|2|key|Key of Apostate|In a shell at a dead end where the lower Ducts meet Bilewater. Opens the inner Slab, the next section.
@ Come back later
do-fleatopia|2|todo|Visit Fleatopia|The flea caravan's last home, in the Putrified Ducts.
tool-pouch-4|2|kit|Tool Pouch 4|From the caravan once it settles in Fleatopia, at roughly 20 to 22 fleas (guides disagree on the exact count).
egg-of-flealia|2|tool-b|Egg of Flealia|Return all 30 fleas to Mooshka.
@ Small pickups (spots are on the map)
small-f18|2|pick|Frayed Rosary String|Spot marked on the map.
# The Slab
map-the-slab|2|map|Map: The Slab|Near the central bench.
key-of-indolent|2|key|Key of Indolent|Hanging from a chain in a room on the west side.
key-of-heretic|2|key|Key of Heretic|Dropped by the last enemy of the gauntlet on the northwest side.
memory-locket-16-the-slab|2|locket|Memory Locket 16: The Slab|Inside a shortcut. Needs the Key of Apostate.|FC
flea-24-slab-chamber|2|flea|Flea 24: Slab chamber|Hidden room at the bottom left of the tall prison chamber.
flea-25-slab-bellway|2|flea|Flea 25: Slab Bellway|Above the Bellway bench, under the light shaft.|FC
mask-shard-14-the-slab|2|mask|Mask Shard 14: The Slab|Platforming in the northeast. Needs the Key of Apostate.|CL,FC
spool-fragment-17-the-slab|2|spool|Spool Fragment 17: The Slab|At the Mount Fay viewpoint. Needs the Key of Apostate.|CG
weaver-effigy-2|2|pick|Weaver Effigy 2|Bottom of the Slab, further south than the First Sinner path.
first-sinner|2|boss|First Sinner|Deep in the Slab.
rune-rage|2|skill|Rune Rage|Beat First Sinner.
the-wailing-mother|2|wish|The Wailing Mother|Songclave board, after five Songclave wishes: beat the Broodmother in the Slab. Silk and Soul point.
@ Small pickups (spots are on the map)
small-f13|2|pick|Frayed Rosary String 1|Spot marked on the map.
small-f14|2|pick|Frayed Rosary String 2|Spot marked on the map.
small-f15|2|pick|Frayed Rosary String 3|Spot marked on the map.
small-s09|2|pick|Shard Bundle|Spot marked on the map.
# Bilewater and the Exhaust Organ
map-bilewater|2|map|Map: Bilewater|Shakra, near the largest central room, 90 rosaries.
bellway-bilewater|2|stop|Bellway: Bilewater|Pay the toll at the station, about 120 rosaries.
flea-28-snitchfly-den|2|flea|Flea 28: Snitchfly den|Small room, behind the thieves' loot.
silkshot|2|tool-r|Silkshot|Take the Ruined Tool from east Bilewater, then repair it with 1 Craftmetal. Three versions exist (Forge Daughter, Twelfth Architect, Mount Fay); any one counts.
memory-locket-17-north-of-the-organ|2|locket|Memory Locket 17: north of the Organ|Hidden dark room, northwest of the Bellway.
flea-27-exhaust-organ|2|flea|Flea 27: Exhaust Organ|Outside the Organ, through the pipes and a hidden room.
phantom|2|boss|Phantom|In the Exhaust Organ.
cross-stitch|2|skill|Cross Stitch|Beat Phantom.|CG
silkeater-organ|2|pick|Silkeater: Exhaust Organ|Inside the Organ.
secret-organ-shortcut|2|secret|Exhaust Organ shortcut|Inside the Organ, left of the path above the Silkeater.
mask-shard-16-bilewater|2|mask|Mask Shard 16: Bilewater|Toxic path with leaping worms.|CL
quick-sling|2|tool-b|Quick Sling|Secret area behind breakable ceilings.
flea-29-bilewater-trap-room|2|flea|Flea 29: Bilewater trap room|Behind the trap room, past the spears.|CG
secret-bile-bench|2|secret|Hidden bench below Flea 29|South of the trap room.|CL
memory-locket-18-groal-bench|2|locket|Memory Locket 18: Groal bench|Inside a breakable cocoon near the hidden bench.|FC
groal-the-great|2|boss|Groal the Great|West arena, in the north of Bilewater.
secret-bile-north|2|secret|Hidden bench in the north|Past Groal the Great.
@ Come back later
throwing-ring|2|tool-r|Throwing Ring|Trail's End, Shakra's wish. Buy all her maps first. Mandatory for Silk and Soul.
shakra-duel|2|boss|Shakra (friendly duel)|Greymoor, after Trail's End.||m:Gone once Act 3 starts.
@ Small pickups (spots are on the map)
small-f05|2|pick|Frayed Rosary String|Spot marked on the map.
# Wisp Thicket
craftmetal-4-wisp-thicket|2|metal|Craftmetal 4: Wisp Thicket|Hidden spot above a breakable ceiling.|FC,CG,CL
mask-shard-8-wisp-thicket|2|mask|Mask Shard 8: Wisp Thicket|Platforming near the east edge.|FC,CG,CL
bone-scroll-wisp|2|pick|Bone Scroll: Wisp Thicket|Top of the tall passage on the east side.|FC,CG,CL
father-of-the-flame|2|boss|Father of the Flame|End of the western path.
wispfire-lantern|1|tool-b|Wispfire Lantern|Beat Father of the Flame.
@ Small pickups (spots are on the map)
small-n04|2|pick|Rosary Necklace|Spot marked on the map.
# Sands of Karak
map-sands-of-karak|2|map|Map: Sands of Karak|Shakra, near the central room, 90 rosaries.
flea-16-sands-of-karak|2|flea|Flea 16: Sands of Karak|Climb roots and coral past the spikes, above the sand.|SS,CG,CL
simple-key-3-sands-of-karak|1|key|Simple Key 3: Sands of Karak|On a corpse by the bench at the eastern tip.
raging-conchfly|2|boss|Raging Conchfly|Top of the area, in front of Coral Tower.|CL,FC
conchcutter|2|tool-r|Conchcutter|Coral Tower.
crustnut|2|key|Crustnut|Behind breakable walls and floors on the left side of the area.|CL,FC
memory-locket-11-sands-of-karak|2|locket|Memory Locket 11: Sands of Karak|Platforming challenge near the Watcher at the Edge.|CL
voltvyrm|2|boss|Voltvyrm|The Voltnest, in the north.
volt-filament|2|tool-b|Volt Filament|Beat Voltvyrm in the Voltnest, in the north.
# The Cradle and the road to Act 3
lace-the-cradle|2|boss|Lace (The Cradle)|Second Lace fight.
silk-heart-3|2|heart|Silk Heart 3|Beat Lace in the Cradle.
silkeater-cradle|2|pick|Silkeater: The Cradle|Below the Terminus.
ventrica-terminus|2|stop|Ventrica: Terminus|In the Cradle, free.
map-the-cradle|2|map|Map: The Cradle|Up the shaft across from the bench, 70 rosaries.
silk-and-soul|2|wish|Silk and Soul|Offered in Songclave. Needs 17 wish points, the six mandatory wishes, 22 fleas returned, the Bellhome, Pale Lake found and Lace beaten in the Cradle.|FC
maidens-soul|2|key|Maiden's Soul|From the Chapel Maid, just west of Bone Bottom.
hermits-soul|2|key|Hermit's Soul|From the Bell Hermit, in the tunnels beside the Bellhart Bellway.
seekers-soul|2|key|Seeker's Soul|Bilewater, in the small building past Groal the Great.
soul-snare|2|key|Soul Snare|Hand the three souls and the Snare Setter to the Caretaker.
ensnare-grand-mother-silk|2|gate|Ensnare Grand Mother Silk|Beat her, then play the Needolin. Do NOT bind her. This starts Act 3.||m:Before this: clear Bone Bottom's board, grab the cursed ending if you want it, and finish hard arenas, which get tougher in Act 3.
# Act 3: into the Abyss
bell-eater|3|boss|Bell Eater|Attacks when you ride a Bellway, most often from the Grand Bellway.
do-snail-shamans|3|todo|Talk to the Snail Shamans|Back at the Ruined Chapel in Moss Grotto.
diving-bell|3|key|Diving Bell|Deep Docks: talk to Ballow for the key, then ride down.
silk-soar|3|abil|Silk Soar|Clear the Abyss for the first time.
secret-abyss-egg|3|secret|Side path in the Abyss|The long drop in the white spikes section.|SO
map-the-abyss|3|map|Map: The Abyss|Above the bottom bench.|FC
@ Moss Grotto
shaman-crest|3|crest|Shaman Crest|Ruined Chapel in Moss Grotto.|SO
elegy-of-the-deep|3|key|Elegy of the Deep|From the Snail Shamans at the Ruined Chapel, after the Abyss.|ND
lost-moss-mother|3|boss|Void Moss Mother|Bottom of Moss Grotto.
the-old-hearts|3|wish|The Old Hearts|Collect 3 of the 4 ancient hearts for the snail shamans. Your four options are in the next section.
# Act 3: the Old Hearts
@ Bellhart
farsight|3|key|Farsight|Built in your Bellhome with parts from the Abyss. Shows your completion % in the menu.
memory-locket-19-above-your-bellhome|3|locket|Memory Locket 19: above your Bellhome|Smash up from the top middle ledge of Bellhart.|SO
mask-shard-18-dark-hearts|3|mask|Mask Shard 18: Dark Hearts|Void hearts wish from the Bellhart board.
survivors-camp-supplies|3|wish|Survivor's Camp Supplies|Tipp and Pill: deliver to Flick at Survivor's Camp in the Marrow.
@ Shellwood
shrine-guardian-seth|3|boss|Shrine Guardian Seth|Guards the way to Nyleth.|SO
nyleth|3|boss|Nyleth|Heart option. Reached from the Grand Gate lift shaft.
@ Sands of Karak
crust-king-khann|3|boss|Crust King Khann|Heart option. Coral Tower, Sands of Karak.
@ Far Fields
skarrsinger-karmelita|3|boss|Skarrsinger Karmelita|Heart option. Hidden part of Far Fields above Hunter's March.|SO
memory-locket-20-far-fields|3|locket|Memory Locket 20: Far Fields|Behind the entrance to Karmelita's memory.
mask-shard-19-gurr-the-outcast|3|mask|Mask Shard 19: Gurr the Outcast|Hunt wish from the Bellhart board.
mask-shard-17-sprintmaster-swift|3|mask|Mask Shard 17: Sprintmaster Swift|Win his races in Far Fields.
@ Lost Verdania
map-verdania|3|map|Map: Verdania|Right of the entrance to the memory.
palestag|3|boss|Palestag|Inside Lost Verdania.
clover-dancers|3|boss|Clover Dancers|Heart option. Lost Verdania, through the Green Prince.
# Act 3: last pickups and the ending
@ Mount Fay
@ Greymoor
crawfather|3|boss|Crawfather|Bring the Craw Summons to the Court of Craws, east side of Greymoor.
hunters-memento|3|key|Hunter's Memento|Complete the Hunter's Journal, then see Nuu at Halfway Home.
@ Wormways
plasmified-zango|3|boss|Plasmified Zango|Advanced Alchemy wish from Zylotol. Play the Needolin at the blue husk.|ND
@ Whispering Vaults
tormented-trobbio|3|boss|Tormented Trobbio|Pain, Anguish and Misery wish. Back on the Stage.
@ Far Fields
sprintmaster-memento|3|key|Sprintmaster Memento|Win Sprintmaster Swift's fourth race.
@ Sands of Karak
watcher-at-the-edge|3|boss|Watcher at the Edge|Play the Needolin at the dormant statue at the far left.|SO,ND
@ Mount Fay
mask-shard-20-brightvein|3|mask|Mask Shard 20: Brightvein|Hidden area in Mount Fay.|SO
pin-badge|3|tool-b|Pin Badge|Fatal Resolve wish: beat Pinstress on Mount Fay.
@ Blasted Steps
lost-garmond|3|boss|Lost Garmond|Hero's Call wish, from the Bellhart board.
@ Whiteward
choral-commandment-whiteward-2|3|pick|Choral Commandment: upper Whiteward|East of the lift shaft, higher up.|SO
@ High Halls
rune-harp-high-halls|3|pick|Rune Harp: High Halls|At the Conductor, past the big arena.
@ The Cradle
pale-nails|3|skill|Pale Nails|In the Cradle, on the way up to the surface.|SO
surface-memento|3|key|Surface Memento|Nameless Town, above the Cradle. Play the Needolin in the house on the right.|SO,ND
@ Fleatopia
pale-steel-needle|3|needle|Pale Steel Needle|Ecstasy of the End: win every flea game at Fleatopia for the last Pale Oil. Needs all 30 fleas. Take it to Plinney with some rosaries.|SO
guardians-memento|3|key|Guardian's Memento|Beat Seth's score in all three flea games.
passing-of-the-age|3|wish|Passing of the Age|Riddle tablet above Fleatopia.|SO
@ Moss Grotto
everbloom|3|abil|Everbloom|Hand in the hearts, then finish the Red Memory.
@ The Abyss
do-final-check|3|todo|Check your percentage|Farsight shows it in the menu. Finish anything missing first.
lost-lace|3|boss|Lost Lace|Final boss. Finish the game after reaching the target % to earn the completion achievements.
# Sea of Sorrow: Pharloom Bay
the-forgotten-sea|2|dwish|The Forgotten Sea|Wish at the Bellhart board; talk to Tipp and Pill. The way in is a breakable wall past Fleatopia and the Pale Lake.
do-squill|2|dtodo|Meet Squill and read the board|In Pharloom Bay. Rest at the bench first.
strength-of-the-sea|2|dwish|Strength of the Sea|Starts by itself when you wake up in Pharloom Bay.
pharloom-bay-supplies|2|dwish|Pharloom Bay Supplies|Tipp and Pill in Bellhart: deliver to Pharloom Bay.
map-pharloom-bay|2|dmap|Map: Pharloom Bay|Squill's shop, 80 rosaries.||
map-islands|2|dmap|Map: the islands|Squill's shop, 120 rosaries.||
trextant|2|dtool-y|Trextant|Squill's shop in town, 350 rosaries.
simple-key-squill|2|dkey|Simple Key: Squill|Town shop. Opens the locked door in Scourer's Fort.
memory-locket-21-squill|2|dlocket|Memory Locket 21: Squill|Town shop, 320 rosaries.
egg-gathering|2|dwish|Egg Gathering|6 Groll Eggs, in the large room above town and near Fleatopia. Rosary reward.
mercy-for-the-scoured|2|dwish|Mercy for the Scoured|Donate 360 rosaries. Only gives a Silk and Soul point in Act 2.
squib-jig-1|2|dkey|Squib Jig 1|Secret area on the Bilewater side, past bouncing lanterns. Silk Soar route.
squib-jig-2|2|dkey|Squib Jig 2|Twin Isles, past the trap floor. Silk Soar and a pogo.
squib-jig-3|2|dkey|Squib Jig 3|Clambite Cove, right side beach, two guards.
squib-jig-4|2|dkey|Squib Jig 4|Sharpshoal Reef, near the freezing water.
salt-satchel|2|dtool-b|Salt Satchel|Reward for the Retrieve Squib Jigs wish (all four jigs).
small-n05|2|dpick|Rosary Necklace|Spot marked on the map.
# Sea of Sorrow: the islands
twin-isles-binoculars|2|dkey|Twin Isles binoculars|Ferry 25 rosaries. Look through them at the top to unlock Sharpshoal Reef.
clambite-cove-binoculars|2|dkey|Clambite Cove binoculars|Ferry 30 rosaries. Unlocks Reelers' Raft.
bugs-adrift|2|dwish|Bugs Adrift|From Peep in the Salty Shell tavern (ferry 15). Clear the gauntlet on Reelers' Raft for the Lightning Bulb.
sharpshoal-chime-puzzle|2|dkey|Sharpshoal chime puzzle|Ferry 30 rosaries. Solving it unlocks Scourer's Fort.
# Sea of Sorrow: Scourer's Fort
map-scourers-fort|2|dmap|Map: Scourer's Fort|Past the first breakable wall: up, first right, up, first right.||
saltpillo|2|dtool-r|Saltpillo|Clear the gauntlet past the map room, then beat the Scourer Pinchclaw.
memory-locket-22-submarine|2|dlocket|Memory Locket 22: submarine|Inside the submarine docked at the bottom right.
seafarer-crest|2|dcrest|Seafarer Crest|From the left bench, go up past Meego and right. Part of Strength of the Sea.|CL
fort-binoculars|2|dkey|Fort binoculars|Past Meego, behind the locked door. Unlocks Saltbreak Manor.
bone-scroll-fort|2|dpick|Bone Scroll: Scourer's Fort|Top of the large bottom room, past the Scourer Cannoneer.
secret-fort-chest|2|dsecret|Chest above the right bench|Over the fort's right bench.|CL
silkeater-fort|2|dpick|Silkeater|Spot marked on the map.
# Sea of Sorrow: Saltbreak Manor and fishing
linecaster|2|dtool-r|Linecaster|Accept Reeler's Rite from Saltservant Scratch.
memory-locket-23-reelers-rite|2|dlocket|Memory Locket 23: Reeler's Rite|Show Scratch 12 different reelbugs.
bedchamber-key|2|dkey|Bedchamber Key|Deliver 36 different reelbugs. Leads to the Lifeblood Lure.
lifeblood-lure|2|dkey|Lifeblood Lure|Opened up by the Bedchamber Key. Needed to hook Plasmidia.
reelers-memento|3|dkey|Reeler's Memento|Catch all 60 reelbugs. No %, but gives the Angler achievement. Two need Silk Soar.|SO
secret-manor-commandment|2|dsecret|Dark corner below Scratch|Below Saltservant Scratch, where one enemy stands alone.
small-h03|2|dpick|Heavy Rosary Necklace|Spot marked on the map.
# Sea of Sorrow: Gamorga and the Drowned Depths
researchers-key|2|dkey|Researcher's Key|One floor above the Gamorga map, behind the door with three power sources.
map-gamorga|2|dmap|Map: Gamorga|Behind the door you open by hitting three power sources.||
plasmalax|2|dboss|Plasmalax|Below the lab in storm-cursed Gamorga. Then escape to earn the Seaswimmer submarine.
captain-blueblood-town|2|dboss|Captain Blueblood (town)|Attacks Pharloom Bay once you own the Seaswimmer.
abersham-the-insatiable|2|dwish|Abersham the Insatiable|Grand Hunt after the Blueblood attack: Salty Shell, then The Pillars. Rosary reward.
map-drowned-depths|2|dmap|Map: Drowned Depths|Bottom of the tall room with Laomuus, then left to the end.||
dreadclaw|2|dboss|Dreadclaw|End of the Drowned Depths. Drops the Lodestone.
plasmidia|2|dboss|Plasmidia|Secret boss. Cast with the Lifeblood Lure at the underground fishing pool in the Drowned Depths.
psalm-cylinder-depths|2|dpick|Psalm Cylinder: Drowned Depths|Fish at the eastern bench of the Drowned Depths.
deep-pearl|2|dtool-b|Deep Pearl|Beat Plasmidia.
secret-depths-bench|2|dsecret|Secret bench in the Drowned Depths|Far right end of the area.
secret-depths-pearl|2|dsecret|Pearl Cluster|At the end of a risky path in the Drowned Depths.
# Sea of Sorrow: Dauntilus and Hatchery Rock
sea-of-sorrow|2|dwish|Sea of Sorrow|Bring the Lodestone to Meego.
map-dauntilus|2|dmap|Map: The Dauntilus|On the main path from the first bench.||m:Gone once you destroy the engines.
captain-blueblood-hatchery-rock|2|dboss|Captain Blueblood (Hatchery Rock)|Final DLC boss, after the ship Dauntilus.
brig-key|2|dkey|Brig Key|Sharpshoal Reef, far right end, after Hatchery Rock.
seafarer-crest-evolved|2|dcrest|Seafarer Crest, evolved|Bind Blueblood after the Hatchery Rock fight. The last DLC %.`;

// id|name|requirement
window.ACH=`# Progress and bosses
ach-granted|Granted|Grant your first wish
ach-liberated|Liberated|Defeat the Bell Beast
ach-pharlooms-welcome|Pharloom's Welcome|Defeat Lace in Deep Docks
ach-servant|Servant|Defeat Fourth Chorus
ach-fanatic|Fanatic|Defeat Widow
ach-judge|Judge|Defeat the Last Judge
ach-last-dance|Last Dance|Defeat the Cogwork Dancers
ach-tragedian|Tragedian|Defeat Trobbio
ach-grey-ghost|Grey Ghost|Defeat Phantom
ach-heretic|Heretic|Defeat First Sinner
ach-white-knight|White Knight|Defeat Lace in the Cradle
ach-harmonious|Harmonious|Learn the Citadel's Threefold song
# Collection
ach-equipped|Equipped|Acquire your first tool
ach-arsenal|Arsenal|Acquire all tools
ach-bound|Bound|Bind your first Silk Skill
ach-woven|Woven|Bind all 6 Silk Skills
ach-claimed|Claimed|Claim your first Crest
ach-consumed|Consumed|Claim all Crests
ach-protected|Protected|Acquire 4 Mask Shards
ach-masked|Masked|Acquire all 20 Mask Shards
ach-restored|Restored|Acquire 2 Spool Fragments
ach-extended|Extended|Acquire all 18 Spool Fragments
ach-regenerated|Regenerated|Acquire all 3 Silk Hearts
ach-entwined|Entwined|Bind Eva
ach-flea-finder|Flea Finder|Rescue 15 lost fleas
ach-fleafriend|Fleafriend|Rescue all 30 fleas and receive their final gift
# World and wishes
ach-resident|Resident|Acquire your own Bellhome
ach-connected|Connected|Open all Bellways
ach-transported|Transported|Open all Ventrica stations
ach-cartographer|Cartographer|Acquire a map of each area
ach-bonded|Bonded|Learn the Beastling Call
ach-keen-hunter|Keen Hunter|Grant Nuu's wish
ach-true-hunter|True Hunter|Receive the Hunter's Memento (complete journal)
ach-glutton|Glutton|Satiate the Grand Gourmand
ach-trails-end|Trail's End|Grant Shakra's wish
# Act 3 bosses
ach-tyrant|Tyrant|Defeat Crust King Khann
ach-seed|Seed|Defeat Nyleth
ach-diva|Diva|Defeat Skarrsinger Karmelita
ach-lamenter|Lamenter|Defeat the Clover Dancers
ach-heros-call|Hero's Call|Defeat Lost Garmond
ach-fatal-resolve|Fatal Resolve|Defeat Pinstress
ach-remembrance|Remembrance|Claim the Everbloom
# Endings
ach-weaver-queen|Weaver Queen|Defeat Grand Mother Silk and bind her power
ach-twisted-child|Twisted Child|Defeat Grand Mother Silk while cursed (see Rite of Rebirth)
ach-snared-silk|Snared Silk|Entrap Grand Mother Silk with the Soul Snare
ach-sister-of-the-void|Sister of the Void|Defeat Lost Lace and free Pharloom
ach-passing-of-the-age|Passing of the Age|Grant the Herald's wish and finish the game
# Full clears and challenge runs
ach-completion|Completion|Reach 100% and finish the game. The 7 DLC points count toward it
ach-speed-completion|Speed Completion|Reach 100% and finish in under 30 hours
ach-speedrunner|Speedrunner|Finish the game in under 5 hours
ach-steel-soul|Steel Soul|Finish in Steel Soul mode
ach-steel-heart|Steel Heart|Reach 100% and finish in Steel Soul mode
# Sea of Sorrow
ach-voyager|Voyager|Acquire the Seaswimmer
ach-marauder|Marauder|Defeat Captain Blueblood at Hatchery Rock
ach-daughter-of-the-depths|Daughter of the Depths|Defeat Plasmidia
ach-angler|Angler|Receive the Reeler's Memento (all 60 reelbugs)`;
