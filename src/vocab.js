// Every word: id | label | symbol | kind | animation | extra sound spoken in Learn | only in this language
// Tamil words and screens are in ta.js.
// Symbols starting with "a:" are drawn in art.js; the rest are Fluent Emoji (MIT).
// Kinds follow the modified Fitzgerald key used by most AAC boards.
export const KINDS = {
  pro: 'People words', verb: 'Doing words', desc: 'Describing words', noun: 'Naming words',
  soc: 'Social words', q: 'Question words', prep: 'Place words', no: 'Stop and no words', misc: 'Little words',
}

const CORE = `
i|I|person-tipping-hand|pro|pop
want|want|a:want|verb|art
more|more|a:more|misc|art
stop|stop|stop-sign|no|pop
go|go|a:go|verb|art
help|help|a:help|verb|art
yes|yes|a:yes|soc|art
no|no|a:no|no|art
like|like|red-heart|verb|beat
eat|eat|fork-and-knife-with-plate|verb|munch|yum yum
drink|drink|cup-with-straw|verb|sip|slurp
finished|finished|a:finished|desc|art
you|you|index-pointing-at-the-viewer|pro|pop
play|play|teddy-bear|verb|jump
look|look|eyes|verb|look
come|come|a:come|verb|art
open|open|a:open|verb|art
up|up|a:up|prep|art
in|in|a:in|prep|art
big|big|a:big|desc|art
myturn|my turn|a:turn|soc|art
toilet|toilet|toilet|noun|wobble
hurt|hurt|adhesive-bandage|desc|shake|ouch
dont|don't|a:dont|no|art
what|what|red-question-mark|q|wobble
where|where|a:where|q|art
who|who|a:who|q|art
it|it|a:it|pro|art
that|that|a:that|pro|art
get|get|a:get|verb|art
give|give|a:give|verb|art
put|put|a:put|verb|art
make|make|building-construction|verb|jump
feel|feel|a:feel|verb|beat
little|little|a:little|desc|art
hot|hot|hot-face|desc|shake
cold|cold|cold-face|desc|shiver|brrr
down|down|a:down|prep|art
out|out|a:out|prep|art
on|on|a:on|prep|art
off|off|a:off|prep|art
again|again|a:again|misc|spin
we|we|a:we|pro|art
good|good|glowing-star|desc|grow
bad|bad|thumbs-down|desc|shake
different|different|a:different|desc|art
and|and|plus|misc|pop
is|is|heavy-equals-sign|misc|pop
`
const F = {
  routine: ['My day', 'alarm-clock', `
wake-up|wake up|alarm-clock|verb|shake|ring ring
=toilet
wash-face|wash face|bubbles|verb|wobble|splash
=wash
=brush
brush-hair|brush hair|hair-pick|verb|write|swish
get-dressed|get dressed|t-shirt|verb|wobble
shoes-on|put on shoes|running-shoe|verb|walk
breakfast|breakfast|bowl-with-spoon|noun|munch|yum
pack-bag|pack my bag|backpack|verb|jump
school-bus|school bus|bus|noun|drive|beep beep
=school
lesson|lesson|teacher|noun|pop
snack|snack|pretzel|noun|munch|crunch
lunch|lunch|bento-box|noun|munch|yum
therapy|therapy|puzzle-piece|noun|wobble
go-home|go home|house-with-garden|verb|pop
homework|homework|memo|noun|write
=play
screen-time|screen time|television|noun|pop
=park
dinner|dinner|curry-rice|noun|munch|yum
tidy-up|tidy up|broom|verb|shake|swish
=medicine
=bath
pyjamas|pyjamas|a:pyjamas|noun|wobble
story|story time|open-book|noun|wobble
bedtime|bedtime|person-in-bed|noun|sleep|good night`],
  family: ['Family', 'a:family', `
my-family|my family|a:family|noun|art
=me
mum|mum|woman|noun|wave
dad|dad|man|noun|wave
brother|brother|boy|noun|jump
sister|sister|girl|noun|jump
ybrother|younger brother|child|noun|jump||ta
ysister|younger sister|girl|noun|wobble||ta
baby|baby|baby|noun|wobble|goo goo
grandma|grandma|old-woman|noun|wave
grandpa|grandpa|old-man|noun|wave
aunt|aunt|woman-curly-hair|noun|wave
uncle|uncle|man-beard|noun|wave
periyappa|father's elder brother|man-white-hair|noun|wave||ta
periyamma|mother's elder sister|woman-white-hair|noun|wave||ta
chithappa|father's younger brother|man-curly-hair|noun|wave||ta
chithi|mother's younger sister|woman-red-hair|noun|wave||ta
cousin|cousin|child|noun|jump
friend|friend|a:friend|noun|art
best-friend|best friend|heart-with-ribbon|noun|beat
neighbour|neighbour|houses|noun|wave
classmate|classmate|student|noun|wave
carer|helper|a:help|noun|art
pet|pet|paw-prints|noun|walk`],
  colours: ['Colours', 'artist-palette', `
red|red|a:c-red|misc|art
blue|blue|a:c-blue|misc|art
yellow|yellow|a:c-yellow|misc|art
green|green|a:c-green|misc|art
orange|orange|a:c-orange|misc|art
purple|purple|a:c-purple|misc|art
pink|pink|a:c-pink|misc|art
brown|brown|a:c-brown|misc|art
black|black|a:c-black|misc|art
white|white|a:c-white|misc|art
grey|grey|a:c-grey|misc|art`],
  numbers: ['Numbers', 'input-numbers', `
n0|zero|a:n-0|misc|art
n1|one|a:n-1|misc|art
n2|two|a:n-2|misc|art
n3|three|a:n-3|misc|art
n4|four|a:n-4|misc|art
n5|five|a:n-5|misc|art
n6|six|a:n-6|misc|art
n7|seven|a:n-7|misc|art
n8|eight|a:n-8|misc|art
n9|nine|a:n-9|misc|art
n10|ten|a:n-10|misc|art
n11|eleven|a:n-11|misc|art
n12|twelve|a:n-12|misc|art
n13|thirteen|a:n-13|misc|art
n14|fourteen|a:n-14|misc|art
n15|fifteen|a:n-15|misc|art
n16|sixteen|a:n-16|misc|art
n17|seventeen|a:n-17|misc|art
n18|eighteen|a:n-18|misc|art
n19|nineteen|a:n-19|misc|art
n20|twenty|a:n-20|misc|art`],
  animals: ['Animals', 'dog-face', `
dog|dog|dog|noun|walk|woof woof
cat|cat|cat|noun|walk|meow
bird|bird|bird|noun|fly|tweet tweet
fish|fish|tropical-fish|noun|swim|blub blub
cow|cow|cow|noun|walk|moo
horse|horse|horse|noun|run|neigh
sheep|sheep|ewe|noun|walk|baa
pig|pig|pig|noun|walk|oink oink
duck|duck|duck|noun|swim|quack quack
hen|hen|chicken|noun|jump|cluck cluck
rabbit|rabbit|rabbit|noun|jump|hop hop
mouse|mouse|mouse|noun|run|squeak
frog|frog|frog|noun|jump|ribbit
monkey|monkey|monkey|noun|jump|ooh ooh aah aah
elephant|elephant|elephant|noun|walk|toot
lion|lion|lion|noun|shake|roar
giraffe|giraffe|giraffe|noun|wobble
bear|bear|bear|noun|walk|growl
snake|snake|snake|noun|swim|hiss
turtle|turtle|turtle|noun|walk
butterfly|butterfly|butterfly|noun|fly|flutter flutter
bee|bee|honeybee|noun|fly|buzz buzz
camel|camel|two-hump-camel|noun|walk
whale|whale|spouting-whale|noun|swim|splash
owl|owl|owl|noun|wobble|hoo hoo`],
  pets: ['Pets', 'paw-prints', `
=dog
puppy|puppy|dog-face|noun|jump|yip yip
=cat
kitten|kitten|cat-face|noun|wobble|mew
=rabbit
hamster|hamster|hamster|noun|run|squeak
goldfish|goldfish|fish|noun|swim|blub blub
parrot|parrot|parrot|noun|fly|squawk
=turtle
=mouse
chick|chick|baby-chick|noun|jump|cheep cheep
walk-dog|walk the dog|guide-dog|verb|walk
feed-pet|feed my pet|bone|verb|munch
stroke|stroke gently|palm-down-hand|verb|write
paw|paw|paw-prints|noun|walk
tail|tail|a:tail|noun|art
vet|vet|stethoscope|noun|beat
nest|nest|nest-with-eggs|noun|wobble
bowl|water bowl|a:bowl|noun|sip`],
  feelings: ['Feelings', 'smiling-face-with-smiling-eyes', `
happy|happy|grinning-face-with-smiling-eyes|desc|jump
sad|sad|crying-face|desc|cry
angry|angry|angry-face|desc|shake|grrr
scared|scared|fearful-face|desc|shiver
tired|tired|yawning-face|desc|sleep
excited|excited|partying-face|desc|jump
calm|calm|relieved-face|desc|breathe
worried|worried|worried-face|desc|wobble
sick|sick|face-with-thermometer|desc|wobble
bored|bored|unamused-face|desc|sleep
silly|silly|zany-face|desc|wobble
surprised|surprised|astonished-face|desc|pop|oh!
confused|confused|confused-face|desc|wobble
hungry|hungry|face-savoring-food|desc|munch
thirsty|thirsty|droplet|desc|rain
loved|loved|smiling-face-with-hearts|desc|beat
frustrated|frustrated|face-with-steam-from-nose|desc|shake
proud|proud|sports-medal|desc|pop
too-loud|too loud|hear-no-evil-monkey|desc|shake
okay|okay|ok-hand|desc|pop`],
  people: ['People', 'a:we', `
teacher|teacher|teacher|noun|wave
doctor|doctor|health-worker|noun|wave
he|he|man-standing|pro|pop
she|she|woman-standing|pro|pop
they|they|a:they|pro|pop
police|police officer|police-officer|noun|wave
firefighter|firefighter|firefighter|noun|wave`],
  food: ['Food', 'red-apple', `
apple|apple|red-apple|noun|munch|crunch
banana|banana|banana|noun|munch
orange-f|orange|tangerine|noun|roll
grapes|grapes|grapes|noun|wobble
strawberry|strawberry|strawberry|noun|munch
watermelon|watermelon|watermelon|noun|munch
mango|mango|mango|noun|munch
idli|idli|a:idli|noun|art||ta
dosa|dosa|a:dosa|noun|art||ta
bread|bread|bread|noun|munch
rice|rice|cooked-rice|noun|munch
noodles|noodles|spaghetti|noun|wobble
egg|egg|egg|noun|roll
chicken-f|chicken|poultry-leg|noun|munch
fish-f|fish to eat|sushi|noun|munch
cheese|cheese|cheese-wedge|noun|munch
soup|soup|steaming-bowl|noun|sip
sandwich|sandwich|sandwich|noun|munch
pizza|pizza|pizza|noun|munch
chips|chips|french-fries|noun|munch
carrot|carrot|carrot|noun|munch|crunch
tomato|tomato|tomato|noun|roll
potato|potato|potato|noun|roll
corn|corn|ear-of-corn|noun|munch
flatbread|flatbread|flatbread|noun|munch
curry|curry|curry-rice|noun|munch
biscuit|biscuit|cookie|noun|munch|crunch
cake|cake|shortcake|noun|munch
ice-cream|ice cream|soft-ice-cream|noun|munch
chocolate|chocolate|chocolate-bar|noun|munch
popcorn|popcorn|popcorn|noun|jump|pop pop pop
pancakes|pancakes|pancakes|noun|munch`],
  drinks: ['Drinks', 'glass-of-milk', `
water|water|tumbler-glass|noun|sip
milk|milk|glass-of-milk|noun|sip
juice|juice|beverage-box|noun|sip
tea|tea|teacup-without-handle|noun|sip
hot-choc|hot drink|hot-beverage|noun|sip
smoothie|smoothie|cup-with-straw|noun|sip
bottle|bottle|baby-bottle|noun|sip`],
  actions: ['Actions', 'person-running', `
walk|walk|person-walking|verb|walk
run|run|person-running|verb|run
jump|jump|person-bouncing-ball|verb|jump|boing
sit|sit|chair|verb|pop
sleep|sleep|sleeping-face|verb|sleep
wash|wash hands|soap|verb|wobble
bath|bath|person-taking-bath|verb|wobble|splash
brush|brush teeth|toothbrush|verb|shake|brush brush
read|read|open-book|verb|wobble
write|write|writing-hand|verb|write
draw|draw|crayon|verb|write
sing|sing|microphone|verb|wobble|la la la
dance|dance|woman-dancing|verb|wobble
listen|listen|ear|verb|beat
swim|swim|person-swimming|verb|swim|splash
climb|climb|person-climbing|verb|float
ride|ride|person-biking|verb|drive
throw|throw|person-playing-handball|verb|fly
push|push|rightwards-pushing-hand|verb|drive
hug|hug|hugging-face|verb|beat
talk|talk|speaking-head|verb|pop
think|think|thinking-face|verb|wobble
wait|wait|hourglass-not-done|verb|spin
cook|cook|cooking|verb|jump|sizzle
clean|clean|broom|verb|shake|swish
watch|watch|television|verb|pop
tickle|tickle|squinting-face-with-tongue|verb|shiver|hee hee
blow|blow|wind-face|verb|breathe|whoosh`],
  describe: ['Describe', 'rainbow', `
fast|fast|high-voltage|desc|run|zoom
slow|slow|snail|desc|walk
loud|loud|speaker-high-volume|desc|shake
quiet|quiet|shushing-face|desc|breathe|shh
wet|wet|sweat-droplets|desc|rain
clean-d|clean|sparkles|desc|grow
dirty|dirty|footprints|desc|walk
yummy|yummy|face-savoring-food|desc|munch|yum
yucky|yucky|nauseated-face|desc|shake|yuck
funny|funny|face-with-tears-of-joy|desc|shiver|ha ha
new|new|wrapped-gift|desc|jump
broken|broken|broken-chain|desc|shake
heavy|heavy|person-lifting-weights|desc|pop
light-d|light|feather|desc|float
same|same|a:same|desc|art
sharp|sharp|scissors|desc|shake|snip snip
soft|soft|teddy-bear|desc|breathe
pretty|pretty|blossom|desc|spin`],
  play: ['Play', 'soccer-ball', `
ball|ball|soccer-ball|noun|jump|boing
teddy|teddy|teddy-bear|noun|wobble
bubbles|bubbles|bubbles|noun|float|pop
blocks|blocks|brick|noun|jump
puzzle|puzzle|puzzle-piece|noun|wobble
balloon|balloon|balloon|noun|float
kite|kite|kite|noun|fly
swing|playground|playground-slide|noun|wobble|whee
trampoline|jumping|person-cartwheeling|noun|jump
game|game|video-game|noun|shake
tablet|tablet|mobile-phone|noun|pop
music|music|musical-notes|noun|float|la la la
drum|drum|drum|noun|shake|boom boom
paint|paint|artist-palette|noun|wobble
book|book|orange-book|noun|wobble
yoyo|yo-yo|yo-yo|noun|jump
robot|robot|robot|noun|shake|beep boop
party|party|party-popper|noun|pop|hooray`],
  places: ['Places', 'house-with-garden', `
home|home|house-with-garden|noun|pop
school|school|school|noun|pop
park|park|national-park|noun|pop
shop|shop|convenience-store|noun|pop
hospital|hospital|hospital|noun|pop
beach|beach|beach-with-umbrella|noun|pop
outside|outside|deciduous-tree|noun|wobble
bed|bed|bed|noun|sleep
bathroom|bathroom|shower|noun|rain
kitchen|kitchen|shallow-pan-of-food|noun|pop
farm|farm|tractor|noun|drive
zoo|zoo|lion|noun|pop
restaurant|restaurant|fork-and-knife|noun|pop
quiet-place|quiet place|tent|noun|breathe`],
  body: ['Body', 'foot', `
head|head|bust-in-silhouette|noun|wobble
eye|eyes|eyes|noun|look
ear|ear|ear|noun|beat
nose|nose|nose|noun|wobble
mouth|mouth|mouth|noun|munch
teeth|teeth|tooth|noun|shake
hand|hand|hand-with-fingers-splayed|noun|wave
arm|arm|flexed-biceps|noun|beat
leg|leg|leg|noun|wobble
foot|foot|foot|noun|jump
tummy|tummy|a:tummy|noun|beat
hair|hair|person-getting-haircut|noun|wobble
medicine|medicine|pill|noun|shake
headache|headache|face-with-head-bandage|noun|wobble|ouch`],
  clothes: ['Clothes', 't-shirt', `
tshirt|T-shirt|t-shirt|noun|wobble
trousers|trousers|jeans|noun|walk
dress|dress|dress|noun|wobble
socks|socks|socks|noun|jump
shoes|shoes|running-shoe|noun|walk
coat|coat|coat|noun|wobble
hat|hat|billed-cap|noun|jump
glasses|glasses|glasses|noun|wobble
gloves|gloves|gloves|noun|wave
scarf|scarf|scarf|noun|wobble
underwear|underwear|briefs|noun|wobble
headphones|headphones|headphone|noun|beat`],
  things: ['Things', 'backpack', `
bag|bag|backpack|noun|jump
pencil|pencil|pencil|noun|write
paper|paper|page-facing-up|noun|float
scissors|scissors|scissors|noun|shake|snip snip
cup|cup|hot-beverage|noun|sip
spoon|spoon|spoon|noun|munch
plate|plate|fork-and-knife-with-plate|noun|spin
door|door|door|noun|wobble|knock knock
light|light|light-bulb|noun|beat
key|key|key|noun|wobble
phone|phone|telephone|noun|shake|ring ring
computer|computer|laptop|noun|pop
table-lamp|sofa|couch-and-lamp|noun|pop
tissue|tissue|roll-of-paper|noun|roll
bin|bin|wastebasket|noun|wobble
present|present|wrapped-gift|noun|jump
flower|flower|sunflower|noun|wobble
tree|tree|deciduous-tree|noun|wobble`],
  shapes: ['Shapes', 'red-triangle', `
circle|circle|hollow-red-circle|noun|roll
square|square|blue-square|noun|wobble
triangle|triangle|red-triangle|noun|wobble
star|star|star|noun|spin
heart|heart|red-heart|noun|beat
diamond|diamond|large-blue-diamond|noun|spin`],
  vehicles: ['Vehicles', 'automobile', `
car|car|automobile|noun|drive|beep beep
bus|bus|bus|noun|drive|the wheels go round and round
train|train|locomotive|noun|drive|choo choo
plane|plane|airplane|noun|fly|zoom
bike|bike|bicycle|noun|drive|ring ring
boat|boat|sailboat|noun|swim|splash
truck|truck|delivery-truck|noun|drive|honk honk
fire-engine|fire engine|fire-engine|noun|drive|nee naw
ambulance|ambulance|ambulance|noun|drive|nee naw
helicopter|helicopter|helicopter|noun|fly|chop chop chop
rocket|rocket|rocket|noun|fly|three, two, one, blast off
tractor|tractor|tractor|noun|drive|chug chug`],
  time: ['Time and weather', 'sun-with-face', `
now|now|backhand-index-pointing-down|misc|jump
later|later|hourglass-done|misc|spin
today|today|tear-off-calendar|misc|pop
tomorrow|tomorrow|right-arrow|misc|drive
yesterday|yesterday|left-arrow|misc|wobble
morning|morning|sunrise|noun|grow
night|night|crescent-moon|noun|breathe
sunny|sunny|sun|desc|spin
rainy|rainy|cloud-with-rain|desc|rain|pitter patter
windy|windy|wind-face|desc|breathe|whoosh
snowy|snowy|snowflake|desc|float
stormy|stormy|cloud-with-lightning-and-rain|desc|shake|boom
birthday|birthday|birthday-cake|noun|jump|happy birthday`],
  small: ['Little words', 'input-latin-letters', `
me|me|person-raising-hand|pro|pop
my|my|a:my|pro|art
your|your|index-pointing-at-the-viewer|pro|pop
this|this|a:this|pro|art
the|the|a:word-the|misc|pop
a|a|a:word-a|misc|pop
to|to|right-arrow|prep|drive
with|with|a:with|prep|art
for|for|a:give|prep|art
under|under|a:under|prep|art
can|can|flexed-biceps|verb|beat
need|need|a:need|verb|art
have|have|a:have|verb|art
see|see|eye|verb|look
say|say|left-speech-bubble|verb|pop
know|know|light-bulb|verb|grow
when|when|alarm-clock|q|shake
why|why|thinking-face|q|wobble
how|how|person-shrugging|q|pop
not|not|cross-mark|no|shake
please|please|folded-hands|soc|beat
thankyou|thank you|a:thanks|soc|art
hello|hello|waving-hand|soc|wave
bye|goodbye|person-raising-hand|soc|wave
sorry|sorry|pensive-face|soc|wobble`],
}
const QUICK = `
q-break|I need a break|national-park|soc
q-loud|It's too loud|hear-no-evil-monkey|soc
q-hurt|Something hurts|face-with-head-bandage|soc
q-toilet|I need the toilet|toilet|soc
q-help|Please help me|sos-button|soc
q-mean|That's not what I mean|person-gesturing-no|soc
q-understand|I don't understand|confused-face|soc
q-space|I need some space|raised-hand|soc
q-time|Give me more time, please|hourglass-not-done|soc
q-else|I want something else|shopping-cart|soc
q-hug|Can I have a hug?|hugging-face|soc
q-play|Do you want to play?|teddy-bear|soc
q-name|What is your name?|name-badge|soc
q-morning|Good morning|sun-with-face|soc
q-how|How are you?|waving-hand|soc
q-love|I love you|heart-hands|soc
q-again|Let's do it again|clapping-hands|soc
q-go|I want to go home|house-with-garden|soc
q-sick|I feel sick|nauseated-face|soc
q-aac|I use this app to talk|speech-balloon|soc
`
// "=dog" shows a word that already lives in another folder.
const parse = (t, folder) => t.trim().split('\n').map(l => {
  if (l[0] === '=') return { ref: l.slice(1) }
  const [id, label, icon, kind, anim = 'pop', snd, only] = l.split('|')
  return { id, label, icon, kind, anim, snd, folder, only }
})

export const FOLDERS = [
  { id: 'core', name: 'Main words', icon: 'house', words: parse(CORE, 'core') },
  { id: 'quick', name: 'Quick talk', icon: 'speech-balloon', words: parse(QUICK, 'quick') },
  ...Object.entries(F).map(([id, [name, icon, t]]) => ({ id, name, icon, words: parse(t, id) })),
  { id: 'mine', name: 'My words', icon: 'star', words: [] },
  { id: 'abc', name: 'Spell', icon: 'input-latin-uppercase', words: [] },
]
export const WORDS = Object.fromEntries(FOLDERS.flatMap(f => f.words).filter(w => w.id).map(w => [w.id, w]))
for (const f of FOLDERS) f.words = f.words.map(w => (w.ref ? WORDS[w.ref] : w))

// Core is ordered so that a bigger vocabulary only ever adds tiles at the end:
// a word a child has learned to reach for never moves.
export const LEVELS = { 1: 12, 2: 24, 3: 48 }

export const TOPICS = ['colours', 'numbers', 'family', 'animals', 'pets', 'routine', 'food', 'actions', 'feelings', 'vehicles', 'play', 'shapes', 'body', 'clothes', 'things', 'people', 'places', 'time', 'core']

// Sentence activity: "_" marks the word that changes.
export const SENTENCES = [
  ['i', 'want', 'food'], ['i', 'want', 'drinks'], ['i', 'like', 'animals'], ['more', 'food'],
  ['i', 'want', 'play'], ['i', 'feel', 'feelings'], ['look', 'animals'], ['i', 'like', 'play'], ['go', 'in', 'vehicles'],
  ['i', 'like', 'colours'], ['look', 'pets'], ['where', 'family'],
]

// Speech sounds in the rough order children master them. "say" is spelled for text-to-speech.
export const SOUNDS = [
  { id: 'p', letter: 'p', say: 'puh', mouth: 'pop', cue: 'Press your lips together, then pop!', words: ['pig', 'pizza', 'puzzle', 'cup'] },
  { id: 'b', letter: 'b', say: 'buh', mouth: 'pop', cue: 'Lips together. Turn your voice on and pop!', words: ['ball', 'bus', 'banana', 'baby'] },
  { id: 'm', letter: 'm', say: 'muh', mouth: 'hum', cue: 'Close your lips and hum. Feel your nose buzz.', words: ['milk', 'monkey', 'mum', 'mouse'] },
  { id: 'h', letter: 'h', say: 'huh', mouth: 'open', cue: 'Open your mouth and breathe out, like fogging a window.', words: ['hat', 'horse', 'happy', 'home'] },
  { id: 'w', letter: 'w', say: 'wuh', mouth: 'round', cue: 'Make a small round kiss, then open.', words: ['water', 'walk', 'watermelon', 'whale'] },
  { id: 'n', letter: 'n', say: 'nuh', mouth: 'tip', cue: 'Tongue up behind your top teeth. Hum through your nose.', words: ['nose', 'night', 'no', 'noodles'] },
  { id: 't', letter: 't', say: 'tuh', mouth: 'tip', cue: 'Tap your tongue behind your top teeth.', words: ['teddy', 'tomato', 'turtle', 'tummy'] },
  { id: 'd', letter: 'd', say: 'duh', mouth: 'tip', cue: 'Tap your tongue and turn your voice on.', words: ['dog', 'duck', 'door', 'dad'] },
  { id: 'k', letter: 'k', say: 'kuh', mouth: 'back', cue: 'Lift the back of your tongue. Let the air burst out.', words: ['cat', 'cake', 'car', 'key'] },
  { id: 'g', letter: 'g', say: 'guh', mouth: 'back', cue: 'Back of your tongue up, voice on.', words: ['go', 'grapes', 'game', 'grandma'] },
  { id: 'f', letter: 'f', say: 'fuh', mouth: 'bite', cue: 'Top teeth rest on your bottom lip. Blow gently.', words: ['fish', 'foot', 'frog', 'flower'] },
  { id: 's', letter: 's', say: 'suh', mouth: 'smile', cue: 'Smile, teeth together, and hiss like a snake.', words: ['sun-s', 'socks', 'sit', 'sandwich'] },
  { id: 'l', letter: 'l', say: 'luh', mouth: 'tip', cue: 'Hold your tongue tip up and sing.', words: ['lion', 'leg', 'light', 'look'] },
  { id: 'sh', letter: 'sh', say: 'shuh', mouth: 'round', cue: 'Round lips, finger up: quiet please.', words: ['shoes', 'sheep', 'shop', 'fish'] },
  { id: 'ch', letter: 'ch', say: 'chuh', mouth: 'round', cue: 'Round lips and sneeze it out, like a train.', words: ['cheese', 'chips', 'chocolate', 'watch'] },
  { id: 'th', letter: 'th', say: 'thuh', mouth: 'tongue', cue: 'Peek your tongue between your teeth and blow.', words: ['think', 'thirsty', 'teeth', 'mouth'] },
  { id: 'ah', letter: 'a', say: 'ah', mouth: 'open', cue: 'Open wide, like at the doctor.', words: ['arm', 'car', 'star', 'park'] },
  { id: 'ee', letter: 'ee', say: 'ee', mouth: 'smile', cue: 'Big smile and hold it.', words: ['eat', 'bee', 'key', 'sleep'] },
  { id: 'oo', letter: 'oo', say: 'oo', mouth: 'round', cue: 'Push your lips out in a tiny circle.', words: ['shoes', 'spoon', 'juice', 'moon-s'] },
]
WORDS['sun-s'] = { id: 'sun-s', label: 'sun', icon: 'sun', kind: 'noun', anim: 'spin', folder: 'sounds' }
WORDS['moon-s'] = { id: 'moon-s', label: 'moon', icon: 'crescent-moon', kind: 'noun', anim: 'breathe', folder: 'sounds' }

export const DEFAULT_STEPS = ['wake-up', 'toilet', 'brush', 'get-dressed', 'breakfast', 'school', 'play', 'dinner', 'bath', 'bedtime']
// Symbols used by the interface itself, so the icon builder bundles them.
export const UI_ICONS = ['speech-balloon', 'puzzle-piece', 'spiral-calendar', 'locked', 'magnifying-glass-tilted-left', 'mouth', 'studio-microphone', 'link', 'framed-picture', 'open-book', 'gear', 'house', 'star', 'lion', 'cat-face', 'panda', 'koala', 'fox', 'rabbit-face', 'butterfly', 't-rex', 'unicorn', 'rocket', 'hourglass-not-done', 'camera', 'turtle']
