// One item per line: id|act|category|name|how|needs|m:missable note
// "# Heading" starts an area. A leading d on the category marks Sea of Sorrow.
//
// IDS ARE PERMANENT. People's saved ticks are stored under them, so:
//   - change names, text, order or areas freely, but never edit or reuse an id
//   - if an id really must change, add  'old-id':'new-id'  to RENAMED below
//   - run  node check-ids.mjs  before pushing; it fails if any shipped id went missing
window.RENAMED={};

window.DATA=`# Moss Grotto and Bone Bottom
silkspear|1|skill|Silkspear|Bound at the end of Mosshome.
druids-eye|1|tool-b|Druid's Eye|Berry Picking wish: give the Moss Druid 3 Mossberries in Mosshome. Turning in all 7 upgrades it to Druid's Eyes (no extra %).
magnetite-brooch|1|tool-y|Magnetite Brooch|Pebb, Bone Bottom shop, 120 rosaries. Grindle stocks it in Act 3.
mask-shard-1-pebbs-shop|1|mask|Mask Shard 1: Pebb's shop|Bone Bottom shop, 300 rosaries.
spool-fragment-1-bone-bottom|1|spool|Spool Fragment 1: Bone Bottom|Trap room east of the lift.
craftmetal-1-pebb|1|metal|Craftmetal 1: Pebb|Bone Bottom shop, 60 rosaries.
simple-key-1-pebb|1|key|Simple Key 1: Pebb|Bone Bottom shop, 500 rosaries. Pricey early; come back for it.
wanderer-crest|1|crest|Wanderer Crest|Chapel of the Wanderer in Bonegrave.|CG
garb-of-the-pilgrims|1|wish|Garb of the Pilgrims|Bone Bottom board: 12 Pilgrim Shawls. Counts toward Silk and Soul.||m:Gone from the board once Act 3 starts.
volatile-flintbeetles|1|wish|Volatile Flintbeetles|Bone Bottom board, after visiting Greymoor or Shellwood: 3 Flintgems.||m:Gone in Act 3. The locket survives on the floor of Survivor's Camp in the Marrow, but the journal entry does not.
memory-locket-1-volatile-flintbeetles|1|locket|Memory Locket 1: Volatile Flintbeetles|Reward for the wish of the same name.
bone-bottom-repairs|1|wish|Bone Bottom Repairs|Bone Bottom board: 200 shell shards. Leads to A Lifesaving Bridge.
a-lifesaving-bridge|1|wish|A Lifesaving Bridge|Bone Bottom board: 300 shell shards. Mandatory for Silk and Soul.
the-terrible-tyrant|1|wish|The Terrible Tyrant|Bone Bottom board: beat the Skull Tyrant.|CG|m:Finish before Act 3 or the reward is lost.
an-icon-of-hope|1|wish|An Icon of Hope|Bone Bottom board: 440 shell shards. Do it before Act 3.||m:Clear the whole Bone Bottom board before Act 3.
secret-start-room|1|secret|Hidden room at the start|Right beside where the game begins.
secret-bone-bridge|1|secret|Room under the bone bridge|Drop off the bone bridge into the water, then swim left through the ribs.
secret-mosshome-web|1|secret|Webbed alcove in Mosshome|Upper Mosshome, behind the thick web on the left.
secret-mosshome-commandment|1|secret|Hidden wall in Mosshome|By the giant pit, two floors above the Mosshome lift.
# The Marrow
compass|1|tool-y|Compass|Shakra sells it for 70 rosaries wherever you meet her, later in Bellhart.
straight-pin|1|tool-r|Straight Pin|On the table in Grindle's prison cell.
shard-pendant|1|tool-y|Shard Pendant|Small room west of the tall central shaft.
tool-pouch-1|1|kit|Tool Pouch 1|Win the Straight Pin aiming challenge.
craftmetal-2-the-marrow|1|metal|Craftmetal 2: The Marrow|East of the middle bench, in a wall behind explosive patches.
bell-beast|1|boss|Bell Beast|Opens the Bellway fast travel network.
silk-heart-1|1|heart|Silk Heart 1|Beat the Bell Beast.
the-lost-fleas|1|wish|The Lost Fleas|Accept from Mooshka at the caravan. Tracks all 30 fleas.
flea-1-the-marrow|1|flea|Flea 1: The Marrow|High in the top right wall of the big room east of the Bellway.
memory-locket-2-the-marrow|1|locket|Memory Locket 2: The Marrow|North edge, near the flea. Beat the pilgrims guarding it.
secret-marrow-floor|1|secret|Collapsing floor near Sherma's gate|Early Marrow, the floor on the left.
secret-marrow-top-wall|1|secret|Wall above the Deep Docks passage|Climb the left wall to the top near Deep Docks, then go right.|CG
secret-marrow-kilik|1|secret|Passage by the spiked floor|Far left, above the spiked floor.|CG
secret-marrow-brute|1|secret|Skull Brute wall|On the right, just past the Kilik passage.|CG
# Hunter's March
curveclaw|1|tool-r|Curveclaw|Mottled Skarr, 140 rosaries. Free in Act 3. Curvesickle upgrade shares the same 1%.
fractured-mask|1|tool-b|Fractured Mask|Mottled Skarr, 260 rosaries. Free in Act 3.
beast-crest|1|crest|Beast Crest|Chapel of the Beast, guarded by the Savage Beastfly.
flea-2-hunters-march|1|flea|Flea 2: Hunter's March|Pogo up the red buds and take the left fork.
memory-locket-3-hunters-march|1|locket|Memory Locket 3: Hunter's March|On a body at the far right, just below the Chapel of the Beast entrance.
secret-trapped-bench|1|secret|Trapped bench switch|The bench room in Hunter's March.
# Deep Docks
swift-step|1|abil|Swift Step|Dash. Reached by playing through Deep Docks.
lace-deep-docks|1|boss|Lace (Deep Docks)|First Lace fight.
sting-shard|1|tool-r|Sting Shard|Forge Daughter, 140 rosaries + 1 Craftmetal.
magma-bell|1|tool-b|Magma Bell|Forge Daughter, 110 rosaries + 1 Craftmetal.
flintslate|1|tool-r|Flintslate|Southeast Deep Docks.|SS
crafting-kit-1|1|kit|Crafting Kit 1|Forge Daughter, 180 rosaries.
mask-shard-2-deep-docks|1|mask|Mask Shard 2: Deep Docks|Above the westernmost bench.|CG
spool-fragment-2-near-forge-daughter|1|spool|Spool Fragment 2: near Forge Daughter|Platforming section close to the Forge Daughter.
spool-fragment-3-southeast-docks|2|spool|Spool Fragment 3: southeast Docks|Platforming section in the southeast.|CL
craftmetal-3-deep-docks|1|metal|Craftmetal 3: Deep Docks|Chest at the bottom behind the Simple Key door.|KEY
flea-3-deep-docks-lava|1|flea|Flea 3: Deep Docks lava|Break the wall left of the Bellway, then go past the lava falls.
flea-4-deep-docks-jar|1|flea|Flea 4: Deep Docks jar|One room right of the first bench.|SS
flea-5-deep-docks-locked-door|2|flea|Flea 5: Deep Docks locked door|Behind the Simple Key door below the Forge Daughter's shop.|CL,KEY
memory-locket-4-deep-docks|2|locket|Memory Locket 4: Deep Docks|Break the wall west of the Diving Bell and follow the lava tunnel down.|CL
secret-docks-ledge|1|secret|Room off the left ledge|Before you ride the platform down, on the ledge to the left.
secret-docks-skarr|1|secret|Room opposite the spikes|After the Skarr fight, down the hole on the left path.
secret-docks-tablet|1|secret|Lore tablet room|Near the bottom, off the right path.
# Far Fields
drifters-cloak|1|move|Drifter's Cloak|Flexile Spines wish: 25 Spine Cores to the Seamstress. Worth 0%, but required. Mandatory for Silk and Soul.
fourth-chorus|1|boss|Fourth Chorus|Guards the way through Far Fields.
warding-bell|1|tool-b|Warding Bell|Bottom of the central room.
weighted-belt|1|tool-y|Weighted Belt|Mort at Pilgrim's Rest, 160 rosaries.
tool-pouch-2|1|kit|Tool Pouch 2|Mort at Pilgrim's Rest, 220 rosaries. Grindle has it in Act 3.
silkspeed-anklets|1|tool-y|Silkspeed Anklets|Weavenest Cindril, behind a Needolin door.|ND
mask-shard-3-above-the-seamstress|1|mask|Mask Shard 3: above the Seamstress|Ride the updraft above her home.|DC
mask-shard-4-skull-cavern|2|mask|Mask Shard 4: Skull Cavern|The cavern has no ground to stand on in its arena.|CL
flea-6-far-fields-cave|1|flea|Flea 6: Far Fields cave|Dark cave high on the left of the windy middle room. Ant ambush.|DC
flea-7-far-fields-bellway|1|flea|Flea 7: Far Fields Bellway|Hidden path under the left platform at the Bellway. Wall grip and grapple help.
memory-locket-5-mort|1|locket|Memory Locket 5: Mort|Pilgrim's Rest, 150 rosaries. Grindle later sells it for 250.
pilgrims-rest-supplies|1|wish|Pilgrim's Rest Supplies|Courier delivery. Half a Silk and Soul point.||m:Gone in Act 3.
secret-fields-wall|1|secret|Bulging stone wall|On the right side of Far Fields.
secret-fields-barrel|1|secret|Path behind the barrel|On the left platforms.
secret-cindril-under|1|secret|Beneath Weavenest Cindril|Under the machine in the panel room.|ND,SS
# Greymoor
thread-storm|1|skill|Thread Storm|Clear the Craw gauntlet, then pogo up outside.
reaper-crest|1|crest|Reaper Crest|Chapel of the Reaper, after its arena.
flea-brew|1|tool-r|Flea Brew|Return 5 fleas; the caravan moves here and Grishkin hands it over.
threefold-pin|1|tool-r|Threefold Pin|Secret room high above the Craw house. Activate the bouncing platforms.
pimpillo|1|tool-r|Pimpillo|Crafted at the bench above Yarnaby's tower, 1 Craftmetal.|CG
tool-pouch-3|1|kit|Tool Pouch 3|Bugs of Pharloom wish from Nuu at Halfway Home: log 100 species in the journal.
crafting-kit-2|1|kit|Crafting Kit 2|Crawbug Clearing wish at Halfway Home: 25 Ragpelts. Mandatory for Silk and Soul.
spool-fragment-4-greymoor|1|spool|Spool Fragment 4: Greymoor|Near the Sinner's Road shortcut.|CG
flea-8-greymoor-east|1|flea|Flea 8: Greymoor east|Above the balloons, past the house on the east side.
flea-9-kratt|1|flea|Flea 9: Kratt|End of the first doorway by the Halfway Home lift.|CG
flea-10-greymoor-dome|2|flea|Flea 10: Greymoor dome|Top of the first tower on the right, via the fans.|FC
memory-locket-6-halfway-home|2|locket|Memory Locket 6: Halfway Home|Hidden room off the upper left ledge.|FC
memory-locket-7-greymoor-tunnels|1|locket|Memory Locket 7: Greymoor tunnels|Break a wall near the Bellway and search the dark tunnels.
secret-greymoor-scroll|1|secret|Bone Scroll nook|West of the start of Greymoor, past the Rosary String shrine.
secret-greymoor-shardillard|1|secret|Corner wall with a Shardillard|Above the wall climb on the left, near Spool Fragment 4.|CG
secret-greymoor-tunnel-1|1|secret|Tunnel wall 1: Mitemother|In the tunnels west of the Bellway, on the way down.
secret-greymoor-tunnel-2|1|secret|Tunnel wall 2: rosaries|Lowest floor of the same tunnels, past a Mite.
secret-greymoor-tunnel-3|1|secret|Tunnel wall 3: lore|Top platform near the lever, at the end of the tunnels.
# Bellhart
widow|1|boss|Widow|Frees Bellhart and opens its shops.|CG
needolin|1|abil|Needolin|Beat Widow.|CG
sharpened-needle|1|needle|Sharpened Needle|Free from Pinmaster Plinney after Widow.
my-missing-courier|1|wish|My Missing Courier|Frey in Bellhart: rescue Tipp. Unlocks more shop stock.
spool-fragment-5-first-courier|1|spool|Spool Fragment 5: First Courier|Frey's shop, once My Missing Courier is done.
multibinder|1|tool-b|Multibinder|Frey's shop after My Missing Courier, 880 rosaries.
my-missing-brother|1|wish|My Missing Brother|Tipp and Pill in Bellhart, follow-up to My Missing Courier.
mask-shard-5-savage-beastfly|1|mask|Mask Shard 5: Savage Beastfly|Savage Beastfly wish. The rematch is in the Fourth Chorus arena.
silver-bells|1|wish|Silver Bells|Bellhart: collect 8 Silver Bells. Counts toward Silk and Soul.
restoration-of-bellhart|1|wish|Restoration of Bellhart|Bellhart board: 250 rosaries.
bellharts-glory|1|wish|Bellhart's Glory|Bellhart board: 400 rosaries. Needed for the Bellhome and Silk and Soul.
pinmasters-oil|2|wish|Pinmaster's Oil|Speak to Plinney BEFORE collecting any Pale Oil so the wish appears.||m:Handing him oil without accepting the wish can skip it, costing a Silk and Soul point.
flea-11-bellhart|1|flea|Flea 11: Bellhart|Bell corridor entrance, behind the far right wall.|CG
memory-locket-8-frey|1|locket|Memory Locket 8: Frey|Bellhart shop, 330 rosaries.
secret-bellhart-slide|1|secret|Wall past the slide|Slide down by the spikes and jump right.
secret-bellhart-shellwood|1|secret|Shortcut to Shellwood|On the left, by the drop to Widow.
secret-bellhart-hermit|1|secret|Crumbling block to the Bell Hermit|Above the path in the tunnels beside the Bellway.
# Shellwood
cling-grip|1|abil|Cling Grip|Beat Sister Splinter. Opens a huge part of the map, so revisit earlier areas.
sister-splinter|1|boss|Sister Splinter|Guards Cling Grip.
longpin|1|tool-r|Longpin|Hidden behind the pink wasp nest.
pollip-pouch|1|tool-b|Pollip Pouch|Rite of the Pollip wish from Greyroot: 6 Pollip Hearts.
mask-shard-6-shellwood|1|mask|Mask Shard 6: Shellwood|Behind a breakable wall, past the flower platforming.
flea-12-shellwood-vines|1|flea|Flea 12: Shellwood vines|Thorny vine room one screen right of Shakra, at the bottom.
rite-of-rebirth|2|wish|Rite of Rebirth|From Greyroot. It curses Hornet and starts the Witch Crest chain.||m:For the Twisted Child ending, beat Grand Mother Silk while cursed, before the cure. The curse cannot be reapplied.
witch-crest|2|crest|Witch Crest|While cursed, see Yarnaby in Greymoor for Infestation Operation (160 rosaries of Steel Spines). Do this in Act 2; reports on late access vary.
secret-shellwood-nest|1|secret|Path behind a wasp nest|On the left, in the area past Sister Splinter.
secret-shellwood-vines|1|secret|Room behind the vines|Vines on a left wall, reached from upper Bellhart.|CG
# Wormways
dead-bugs-purse|1|tool-y|Dead Bug's Purse|On a corpse near the northern entrance. Becomes Shell Satchel in Steel Soul.
plasmium-phial|1|tool-r|Plasmium Phial|Alchemist's Assistant wish from Zylotol.
mask-shard-7-wormways|1|mask|Mask Shard 7: Wormways|Behind a breakable wall in the south.
sharpdart|2|skill|Sharpdart|Weavenest Karn.|ND,CL
flea-13-wormways|1|flea|Flea 13: Wormways|Above the locked door. Kill the flying enemy holding it.
memory-locket-9-wormways|1|locket|Memory Locket 9: Wormways|End of the Plasmium tunnels, past a Simple Key door.|KEY
secret-wormways-bonegrave|1|secret|Way through to Bonegrave|From the second Plasmium area, go left and drop to the bottom.
# Sinner's Road
barbed-bracelet|1|tool-y|Barbed Bracelet|On a corpse in the pit at the end of the first road.
tacks|1|tool-r|Tacks|Roach Guts wish from Crull and Benjin: 10 guts. In Act 3, take them from the hut floor instead.
simple-key-2-roachkeeper|1|key|Simple Key 2: Roachkeeper|Dropped by the Roachkeeper.
flea-14-sinners-road|1|flea|Flea 14: Sinner's Road|Caged with roaches, through a door on the east side.|CG
secret-sinners-mist|1|secret|Hidden way to the Mist|Top left, above the Roachkeeper's platform.|CG
secret-sinners-trapdoor|1|secret|Trapdoor shortcut|The left trapdoor, after you get the Simple Key here.
# Wisp Thicket
wispfire-lantern|1|tool-b|Wispfire Lantern|Beat Father of the Flame.
mask-shard-8-wisp-thicket|2|mask|Mask Shard 8: Wisp Thicket|Platforming near the east edge.|FC
craftmetal-4-wisp-thicket|2|metal|Craftmetal 4: Wisp Thicket|Hidden spot above a breakable ceiling.|FC
# Blasted Steps
needle-strike|1|abil|Needle Strike|Taught by Pinstress in her house.
magnetite-dice|1|tool-y|Magnetite Dice|Win the dice game with Lumble. In Act 3 Grindle sells them for 300.
snitch-pick|1|tool-b|Snitch Pick|Grindle, 740 rosaries.
thiefs-mark|1|tool-y|Thief's Mark|Grindle, 350 rosaries.
crafting-kit-3|1|kit|Crafting Kit 3|Grindle, 700 rosaries.
spool-fragment-6-grindle|1|spool|Spool Fragment 6: Grindle|Grindle, 680 rosaries.
mask-shard-9-blasted-steps|2|mask|Mask Shard 9: Blasted Steps|Hidden jump on the west border. Silk Soar also works.|FC
craftmetal-5-blasted-steps|1|metal|Craftmetal 5: Blasted Steps|Drop through a hole on the east side of the room before the Last Judge.
flea-15-blasted-steps|1|flea|Flea 15: Blasted Steps|Top left of a tall spiked room past the Bellway.|CG
memory-locket-10-blasted-steps|1|locket|Memory Locket 10: Blasted Steps|In the room above the first bench.|CG
last-judge|1|boss|Last Judge|Guards the Citadel. Beating it opens Act 2.
secret-steps-silkeater|1|secret|Silkeater room|Below the pilgrims' platform, right of a ledge with a sack of rosaries.
secret-steps-beast|1|secret|Hidden drop above the signboard|From Flea 15's area, right of the ledge above the signboard.|CG,DC
# Sands of Karak
simple-key-3-sands-of-karak|1|key|Simple Key 3: Sands of Karak|On a corpse by the bench at the eastern tip.
conchcutter|2|tool-r|Conchcutter|Coral Tower.
volt-filament|2|tool-b|Volt Filament|Beat Voltwyrm.
flea-16-sands-of-karak|2|flea|Flea 16: Sands of Karak|Climb roots and coral past the spikes, above the sand.|SS,CG,CL
memory-locket-11-sands-of-karak|2|locket|Memory Locket 11: Sands of Karak|Platforming challenge near the Watcher at the Edge.
# Weavenest Atla
weavelight|1|tool-b|Weavelight|Beat the pair of Moss Mothers west of the bench.|ND
mask-shard-10-weavenest-atla|1|mask|Mask Shard 10: Weavenest Atla|East exit of the elevator shaft.|ND
spool-fragment-7-weavenest-atla|1|spool|Spool Fragment 7: Weavenest Atla|West exit of the elevator shaft.|CG
snare-setter|2|key|Snare Setter|West of the lift shaft. Counts 0%, but Silk and Soul needs it.|FC
sylphsong-bind-eva|2|abil|Sylphsong (bind Eva)|Speak to Eva each time you add Crests and slots. The final step takes 6 Crests and about 17 spent Memory Lockets.
secret-atla-eva|1|secret|Wall to Eva|Bottom level, on the right after the machine drops you.|ND
secret-atla-vines|1|secret|Corridor behind the vines|Lower east side, past the pond near the bench.|ND
# Underworks
clawline|2|abil|Clawline|Clear the Cauldron.
delvers-drill|2|tool-r|Delver's Drill|South of the Grand Gate lift.
cogwork-wheel|2|tool-r|Cogwork Wheel|Twelfth Architect, 360 rosaries + 1 Craftmetal.
sawtooth-circlet|2|tool-b|Sawtooth Circlet|Twelfth Architect, 230 rosaries + 1 Craftmetal.
scuttlebrace|2|tool-y|Scuttlebrace|Twelfth Architect, 140 rosaries + 1 Craftmetal.
crafting-kit-4|2|kit|Crafting Kit 4|Twelfth Architect, 450 rosaries.
architect-crest|2|crest|Architect Crest|Chapel near the Twelfth Architect. The door asks for 25 tools and 110 rosaries.
spool-fragment-8-cauldron|2|spool|Spool Fragment 8: Cauldron|West of the Cauldron.|CG
spool-fragment-9-confession-pit|2|spool|Spool Fragment 9: confession pit|Pit near the lift to Trobbio's arena, 300 rosaries.
craftmetal-6-underworks|2|metal|Craftmetal 6: Underworks|Tunnel at the eastern end, directly south of where you get Clawline.
flea-17-underworks-lava|2|flea|Flea 17: Underworks lava|Left door of the lava chamber, past the exploding bugs.
flea-18-underworks-west|2|flea|Flea 18: Underworks west|Reached from Wisp Thicket through a trapdoor switch.|FC
memory-locket-12-underworks|2|locket|Memory Locket 12: Underworks|Through a false ceiling above the confession benches.
memory-locket-13-grand-bellway|2|locket|Memory Locket 13: Grand Bellway|From the eastern Underworks, after beating Phantom or Trobbio.
secret-underworks-string|2|secret|Wall on the way to the Choral Chambers|Top path, right of the second climb.
secret-underworks-scroll|2|secret|Drapelord's corner|Middle area, west side.
secret-underworks-bundle|2|secret|Undercrank's store|Past the Undercrank fight.
secret-underworks-lore|2|secret|Needolin memory room|Just past the Architect Crest chapel.|ND
# Choral Chambers, Songclave and Grand Gate
cogwork-dancers|2|boss|Cogwork Dancers|Main Citadel boss.
the-threefold-song|2|wish|The Threefold song|Learn all three Citadel melodies (High Halls, Whispering Vaults, Cogwork Core) to open the lift to the Cradle.
the-wandering-merchant|2|wish|The Wandering Merchant|Rescue Jubilana. Opens her Songclave shop.
simple-key-4-jubilana|2|key|Simple Key 4: Jubilana|Comes with The Wandering Merchant.
ascendants-grip|2|tool-y|Ascendant's Grip|Jubilana, 350 rosaries.
spool-extender|2|tool-b|Spool Extender|Jubilana, 720 rosaries.
mask-shard-11-jubilana|2|mask|Mask Shard 11: Jubilana|Songclave shop, 750 rosaries.
spool-fragment-10-jubilana|2|spool|Spool Fragment 10: Jubilana|Songclave shop, 500 rosaries, after The Lost Merchant.
the-lost-merchant|2|wish|The Lost Merchant|Find Jubilana again, in Memorium.
spider-strings|2|tool-y|Spider Strings|Jubilana, 320 rosaries, after The Lost Merchant.
craftmetal-7-jubilana|2|metal|Craftmetal 7: Jubilana|Songclave shop, after The Lost Merchant.
spool-fragment-11-grand-gate|2|spool|Spool Fragment 11: Grand Gate|Moving platform challenge.|CG
spool-fragment-12-balm-for-the-wounded|2|spool|Spool Fragment 12: Balm for the Wounded|Sherma's wish in Songclave. Mandatory for Silk and Soul.
building-up-songclave|2|wish|Building Up Songclave|Songclave board: 300 rosaries.
strengthening-songclave|2|wish|Strengthening Songclave|Songclave board: 500 rosaries. Mandatory for Silk and Soul.
fine-pins|2|wish|Fine Pins|Songclave board: 12 pins. Silk and Soul point.
cloaks-of-the-choir|2|wish|Cloaks of the Choir|Songclave board: 16 Choir Cloaks. Silk and Soul point.
reserve-bind|2|tool-b|Reserve Bind|Final Audience wish: finish it by beating the Second Sentinel.
flea-19-choral-chambers-cage|2|flea|Flea 19: Choral Chambers cage|End of a spiked hallway.
flea-20-choral-chambers-saws|2|flea|Flea 20: Choral Chambers saws|Above the sawblade room. Blow up the floor to get in.
secret-spa|2|secret|Way into the Citadel Spa|Upper left, past the bench.
secret-glass-shortcut|2|secret|Glass shortcut|By a ledge on the left side.
secret-glass-room|2|secret|Empty glass room|On the right side, behind a pane of glass.
# Whiteward
the-unravelled|2|boss|The Unravelled|Bottom of Whiteward. The White Key opens the area.
silk-heart-2|2|heart|Silk Heart 2|Beat The Unravelled.
injector-band|2|tool-b|Injector Band|On a shelf, tucked away before the drop to the Underworks.
spool-fragment-13-whiteward|2|spool|Spool Fragment 13: Whiteward|Below the main lift.
# Cogwork Core
mask-shard-12-cogwork-core|2|mask|Mask Shard 12: Cogwork Core|Win the arena on the west side.
spool-fragment-14-cogwork-core|2|spool|Spool Fragment 14: Cogwork Core|Southeast. A cogwork bug blocks the lever.
# Whispering Vaults
trobbio|2|boss|Trobbio|On the stage.
claw-mirror|2|tool-b|Claw Mirror|Beat Trobbio. The Act 3 rematch upgrades it (same 1%).
shining-needle|2|needle|Shining Needle|Pale Oil sits at the west edge of the Vaults. Take it to Plinney, but read Pinmaster's Oil in the Bellhart section first.
mask-shard-13-whispering-vaults|2|mask|Mask Shard 13: Whispering Vaults|Box puzzle in the east.|CG
flea-21-vaults-block-puzzle|2|flea|Flea 21: Vaults block puzzle|Top right corner of the largest chamber.
flea-22-outside-songclave|2|flea|Flea 22: outside Songclave|Hidden path through spikes and sawblades.|FC
memory-locket-14-whispering-vaults|2|locket|Memory Locket 14: Whispering Vaults|Hidden room below the exit to the outside area.
secret-vaults-silkeater|2|secret|Lampbearer ledge|Below the Songclave shortcut.
secret-vaults-isamor|2|secret|Path behind the bench|By the bench near the Sacred Cylinder.
secret-vaults-bundle|2|secret|Top right ledge|Reached from the hanging platforms.
# High Halls
cogfly|2|tool-r|Cogfly|Workbench beside the updraft section, 1 Craftmetal.|DC
rosary-cannon|2|tool-r|Rosary Cannon|Locked room before the arena.|KEY
spool-fragment-15-high-halls|2|spool|Spool Fragment 15: High Halls|Platforming in the first tower.|FC
secret-halls-psalm|2|secret|Wall in the grapple section|In the part of High Halls with the Clawline rings.|CL
# Memorium
voltvessels|2|tool-r|Voltvessels|Hidden room with electric enemies, near the giant flea.
spool-fragment-16-memorium|2|spool|Spool Fragment 16: Memorium|Platforming in the west room.|FC
flea-23-huge-flea|2|flea|Flea 23: Huge Flea|Caged near the top. It fights you once freed; hit it until it calms down.
memory-locket-15-memorium|2|locket|Memory Locket 15: Memorium|Third floor, past the shooting flowers.
secret-memorium-ducts|2|secret|Back door to the Putrified Ducts|Leave through the hidden door and go to the far right end.|FC
# The Slab
key-of-apostate|2|key|Key of Apostate|Hidden in a shell at a dead end in upper Bilewater. Opens the Slab routes below.
first-sinner|2|boss|First Sinner|Deep in the Slab.
rune-rage|2|skill|Rune Rage|Beat First Sinner.
mask-shard-14-the-slab|2|mask|Mask Shard 14: The Slab|Platforming in the northeast. Needs the Key of Apostate.|CL
spool-fragment-17-the-slab|2|spool|Spool Fragment 17: The Slab|At the Mount Fay viewpoint. Needs the Key of Apostate.|CG
the-wailing-mother|2|wish|The Wailing Mother|Songclave board: beat the Broodmother in the Slab. Silk and Soul point.
flea-24-slab-chamber|2|flea|Flea 24: Slab chamber|Hidden room at the bottom left of the tall prison chamber.
flea-25-slab-bellway|2|flea|Flea 25: Slab Bellway|Above the Bellway bench, under the light shaft.|FC
memory-locket-16-the-slab|2|locket|Memory Locket 16: The Slab|Inside a shortcut. Needs the Key of Apostate.
# Mount Fay
faydown-cloak|2|move|Faydown Cloak|Double jump, at the top of the climb. Worth 0%, but dozens of pickups need it.|CL
memory-crystal|2|tool-b|Memory Crystal|Ice room near the west bench.
mask-shard-15-mount-fay|2|mask|Mask Shard 15: Mount Fay|Floating near the west bench.|FC
flea-26-mount-fay|2|flea|Flea 26: Mount Fay|Hidden top left room of the icy water room.|FC
secret-fay-workshop|2|secret|Hidden workshop bench|Below the peak.|CL
# Bilewater
phantom|2|boss|Phantom|In the Exhaust Organ.
cross-stitch|2|skill|Cross Stitch|Beat Phantom.
quick-sling|2|tool-b|Quick Sling|Secret area behind breakable ceilings.
throwing-ring|2|tool-r|Throwing Ring|Trail's End, Shakra's wish. Buy all her maps first. Mandatory for Silk and Soul.
silkshot|2|tool-r|Silkshot|Take the Ruined Tool from east Bilewater, then repair it with 1 Craftmetal. Three versions exist (Forge Daughter, Twelfth Architect, Mount Fay); any one counts.
mask-shard-16-bilewater|2|mask|Mask Shard 16: Bilewater|Toxic path with leaping worms.|CL
flea-27-exhaust-organ|2|flea|Flea 27: Exhaust Organ|Outside the Organ, through the pipes and a hidden room.
flea-28-snitchfly-den|2|flea|Flea 28: Snitchfly den|Small room, behind the thieves' loot.
flea-29-bilewater-trap-room|2|flea|Flea 29: Bilewater trap room|Behind the trap room, past the spears.|CG
memory-locket-17-north-of-the-organ|2|locket|Memory Locket 17: north of the Organ|Hidden dark room, northwest of the Bellway.
memory-locket-18-groal-bench|2|locket|Memory Locket 18: Groal bench|Inside a breakable cocoon near the hidden bench.|FC
secret-bile-bench|2|secret|Hidden bench below Flea 29|South of the trap room.|CL
secret-bile-north|2|secret|Hidden bench in the north|Past Groal the Great.
secret-bile-bud|2|secret|Twisted Bud chamber|Entered from the Whispering Vaults, not from Bilewater.|CL
secret-organ-shortcut|2|secret|Exhaust Organ shortcut|Inside the Organ, left of the path above the Silkeater.
# Putrified Ducts and Fleatopia
wreath-of-purity|2|tool-b|Wreath of Purity|Hidden room east of the Bellway.
longclaw|2|tool-b|Longclaw|Broodfeast wish from the Huntress. Feeding the Runt instead also pays out.
craftmetal-8-putrified-ducts|2|metal|Craftmetal 8: Putrified Ducts|Far eastern end of the Pale Lake.
flea-30-vog|2|flea|Flea 30: Vog|Flea hunter near the Huntress's house, reached via the plants.
spool-fragment-18-mooshkas-gift|2|spool|Spool Fragment 18: Mooshka's gift|From Mooshka at the Grand Gate, after the Last Judge. The wiki says 12 fleas, other guides say 14.
tool-pouch-4|2|kit|Tool Pouch 4|From the caravan once it settles in Fleatopia, at roughly 20 to 22 fleas (guides disagree on the exact count).
egg-of-flealia|2|tool-b|Egg of Flealia|Return all 30 fleas to Mooshka.
hivesteel-needle|2|needle|Hivesteel Needle|Great Taste of Pharloom wish (feed the Grand Gourmand) gives the second Pale Oil. Take it to Plinney with some rosaries. Not possible while cursed.
# The Cradle and the road to Act 3
silk-and-soul|2|wish|Silk and Soul|Offered in Songclave. Needs 17 wish points, the six mandatory wishes, 22 fleas returned, the Bellhome, Pale Lake found and Lace beaten in the Cradle.|FC
lace-the-cradle|2|boss|Lace (The Cradle)|Second Lace fight.
silk-heart-3|2|heart|Silk Heart 3|Beat Lace in the Cradle.
maidens-soul|2|key|Maiden's Soul|From the Chapel Maid, just west of Bone Bottom.
hermits-soul|2|key|Hermit's Soul|From the Bell Hermit, in the tunnels beside the Bellhart Bellway.
seekers-soul|2|key|Seeker's Soul|Bilewater, in the small building past Groal the Great.
soul-snare|2|key|Soul Snare|Hand the three souls and the Snare Setter to the Caretaker.
ensnare-grand-mother-silk|2|gate|Ensnare Grand Mother Silk|Beat her, then play the Needolin. Do NOT bind her. This starts Act 3.||m:Before this: clear Bone Bottom's board, grab the cursed ending if you want it, and finish hard arenas, which get tougher in Act 3.
# Act 3
silk-soar|3|abil|Silk Soar|Clear the Abyss for the first time.
farsight|3|key|Farsight|Built in your Bellhome with parts from the Abyss. Shows your completion % in the menu.
shaman-crest|3|crest|Shaman Crest|Ruined Chapel in Moss Grotto.|SO
pale-nails|3|skill|Pale Nails|In the Cradle, on the way up to the surface.|SO
mask-shard-17-sprintmaster-swift|3|mask|Mask Shard 17: Sprintmaster Swift|Win his races in Far Fields.
mask-shard-18-dark-hearts|3|mask|Mask Shard 18: Dark Hearts|Void hearts wish from the Bellhart board.
mask-shard-19-gurr-the-outcast|3|mask|Mask Shard 19: Gurr the Outcast|Hunt wish from the Bellhart board.
mask-shard-20-brightvein|3|mask|Mask Shard 20: Brightvein|Hidden area in Mount Fay.|SO
pin-badge|3|tool-b|Pin Badge|Fatal Resolve wish: beat Pinstress on Mount Fay.
pale-steel-needle|3|needle|Pale Steel Needle|Ecstasy of the End: win every flea game at Fleatopia for the last Pale Oil. Needs all 30 fleas. Take it to Plinney with some rosaries.|SO
the-old-hearts|3|wish|The Old Hearts|Collect 3 of the 4 ancient hearts for the snail shamans. The four rows below are your options.
crust-king-khann|3|boss|Crust King Khann|Heart option. Coral Tower, Sands of Karak.
nyleth|3|boss|Nyleth|Heart option. Reached from the Grand Gate lift shaft.
skarrsinger-karmelita|3|boss|Skarrsinger Karmelita|Heart option. Hidden part of Far Fields above Hunter's March.
clover-dancers|3|boss|Clover Dancers|Heart option. Lost Verdania, through the Green Prince.
everbloom|3|abil|Everbloom|Hand in the hearts, then finish the Red Memory.
memory-locket-19-above-your-bellhome|3|locket|Memory Locket 19: above your Bellhome|Smash up from the top middle ledge of Bellhart.|SO
memory-locket-20-far-fields|3|locket|Memory Locket 20: Far Fields|Behind the entrance to Karmelita's memory.
lost-lace|3|boss|Lost Lace|Final boss. Finish the game after reaching the target % to earn the completion achievements.
secret-abyss-egg|3|secret|Side path in the Abyss|The long drop in the white spikes section.|SO
# Sea of Sorrow: Pharloom Bay
the-forgotten-sea|2|dwish|The Forgotten Sea|Wish at the Bellhart board; talk to Tipp and Pill. The way in is a breakable wall past Fleatopia and the Pale Lake.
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
# Sea of Sorrow: the islands
twin-isles-binoculars|2|dkey|Twin Isles binoculars|Ferry 25 rosaries. Look through them at the top to unlock Sharpshoal Reef.
clambite-cove-binoculars|2|dkey|Clambite Cove binoculars|Ferry 30 rosaries. Unlocks Reelers' Raft.
bugs-adrift|2|dwish|Bugs Adrift|From Peep in the Salty Shell tavern (ferry 15). Clear the gauntlet on Reelers' Raft for the Lightning Bulb.
sharpshoal-chime-puzzle|2|dkey|Sharpshoal chime puzzle|Ferry 30 rosaries. Solving it unlocks Scourer's Fort.
# Sea of Sorrow: Scourer's Fort
saltpillo|2|dtool-r|Saltpillo|Clear the gauntlet past the map room, then beat the Scourer Pinchclaw.
memory-locket-22-submarine|2|dlocket|Memory Locket 22: submarine|Inside the submarine docked at the bottom right.
seafarer-crest|2|dcrest|Seafarer Crest|From the left bench, go up past Meego and right. Part of Strength of the Sea.|CL
fort-binoculars|2|dkey|Fort binoculars|Past Meego, behind the locked door. Unlocks Saltbreak Manor.
secret-fort-chest|2|dsecret|Chest above the right bench|Over the fort's right bench.|CL
# Sea of Sorrow: Saltbreak Manor and fishing
linecaster|2|dtool-r|Linecaster|Accept Reeler's Rite from Saltservant Scratch.
memory-locket-23-reelers-rite|2|dlocket|Memory Locket 23: Reeler's Rite|Show Scratch 12 different reelbugs.
bedchamber-key|2|dkey|Bedchamber Key|Deliver 36 different reelbugs. Leads to the Lifeblood Lure.
lifeblood-lure|2|dkey|Lifeblood Lure|Opened up by the Bedchamber Key. Needed to hook Plasmidia.
reelers-memento|3|dkey|Reeler's Memento|Catch all 60 reelbugs. No %, but gives the Angler achievement. Two need Silk Soar.|SO
secret-manor-commandment|2|dsecret|Dark corner below Scratch|Below Saltservant Scratch, where one enemy stands alone.
# Sea of Sorrow: Gamorga and the Drowned Depths
plasmalax|2|dboss|Plasmalax|Below the lab in storm-cursed Gamorga. Then escape to earn the Seaswimmer submarine.
captain-blueblood-town|2|dboss|Captain Blueblood (town)|Attacks Pharloom Bay once you own the Seaswimmer.
abersham-the-insatiable|2|dwish|Abersham the Insatiable|Grand Hunt after the Blueblood attack: Salty Shell, then The Pillars. Rosary reward.
dreadclaw|2|dboss|Dreadclaw|End of the Drowned Depths. Drops the Lodestone.
plasmidia|2|dboss|Plasmidia|Secret boss. Cast with the Lifeblood Lure at the underground fishing pool in the Drowned Depths.
deep-pearl|2|dtool-b|Deep Pearl|Beat Plasmidia.
secret-depths-bench|2|dsecret|Secret bench in the Drowned Depths|Far right end of the area.
secret-depths-pearl|2|dsecret|Pearl Cluster|At the end of a risky path in the Drowned Depths.
# Sea of Sorrow: Dauntilus and Hatchery Rock
sea-of-sorrow|2|dwish|Sea of Sorrow|Bring the Lodestone to Meego.
captain-blueblood-hatchery-rock|2|dboss|Captain Blueblood (Hatchery Rock)|Final DLC boss, after the ship Dauntilus.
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
