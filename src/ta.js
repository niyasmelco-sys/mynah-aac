// Tamil. One line per word: id | word | form used before "want/need/can" | sound spoken in Learn
const W = `
i|நான்
want|வேண்டும்
more|இன்னும்
stop|நிறுத்து|நிறுத்த
go|போ|போக
help|உதவி
yes|ஆமாம்
no|இல்லை
like|பிடிக்கும்
eat|சாப்பிடு|சாப்பிட|ம்ம் ம்ம்
drink|குடி|குடிக்க
finished|முடிந்தது
you|நீ
play|விளையாடு|விளையாட
look|பார்|பார்க்க
come|வா|வர
open|திற|திறக்க
up|மேலே
in|உள்ளே
big|பெரிய
myturn|என் முறை
toilet|கழிப்பறை
hurt|வலிக்கிறது||ஆ
dont|வேண்டாம்
what|என்ன
where|எங்கே
who|யார்
it|இது
that|அது
get|எடு|எடுக்க
give|கொடு|கொடுக்க
put|வை|வைக்க
make|செய்|செய்ய
feel|உணர்வு
little|சின்ன
hot|சூடு
cold|குளிர்
down|கீழே
out|வெளியே
on|மேல்
off|அகற்று|அகற்ற
again|மறுபடியும்
we|நாங்கள்
good|நல்ல
bad|கெட்ட
different|வேறு
and|மற்றும்
is|இருக்கிறது
q-break|எனக்கு ஓய்வு வேண்டும்
q-loud|சத்தம் அதிகமாக இருக்கிறது
q-hurt|எனக்கு வலிக்கிறது
q-toilet|நான் கழிப்பறை போக வேண்டும்
q-help|தயவுசெய்து எனக்கு உதவுங்கள்
q-mean|நான் அதைச் சொல்லவில்லை
q-understand|எனக்குப் புரியவில்லை
q-space|என்னைக் கொஞ்சம் தனியாக விடுங்கள்
q-time|எனக்கு இன்னும் நேரம் கொடுங்கள்
q-else|எனக்கு வேறு ஏதாவது வேண்டும்
q-hug|என்னைக் கட்டிப்பிடிப்பீர்களா?
q-play|என்னோடு விளையாட வருகிறாயா?
q-name|உங்கள் பெயர் என்ன?
q-morning|காலை வணக்கம்
q-how|எப்படி இருக்கிறீர்கள்?
q-love|உங்களை எனக்கு ரொம்பப் பிடிக்கும்
q-again|மறுபடியும் செய்யலாம்
q-go|நான் வீட்டுக்குப் போக வேண்டும்
q-sick|எனக்கு உடம்பு சரியில்லை
q-aac|நான் பேச இந்தச் செயலியைப் பயன்படுத்துகிறேன்
wake-up|எழுந்திரு|எழுந்திருக்க|ட்ரிங் ட்ரிங்
wash-face|முகம் கழுவு|முகம் கழுவ
brush-hair|தலை சீவு|தலை சீவ
get-dressed|உடை அணி|உடை அணிய
shoes-on|காலணி போடு|காலணி போட
breakfast|காலை உணவு
pack-bag|பையை அடுக்கு|பையை அடுக்க
school-bus|பள்ளிப் பேருந்து||பீப் பீப்
lesson|பாடம்
snack|சிற்றுண்டி
lunch|மதிய உணவு
therapy|பயிற்சி
go-home|வீட்டுக்குப் போ|வீட்டுக்குப் போக
homework|வீட்டுப்பாடம்
screen-time|டிவி நேரம்
dinner|இரவு உணவு
tidy-up|ஒழுங்குபடுத்து|ஒழுங்குபடுத்த
pyjamas|இரவு உடை
story|கதை நேரம்
bedtime|தூங்கும் நேரம்||இனிய இரவு
my-family|என் குடும்பம்
mum|அம்மா
dad|அப்பா
brother|அண்ணன்
sister|அக்கா
ybrother|தம்பி
ysister|தங்கை
baby|குழந்தை||ங்கா ங்கா
grandma|பாட்டி
grandpa|தாத்தா
aunt|அத்தை
uncle|மாமா
periyappa|பெரியப்பா
periyamma|பெரியம்மா
chithappa|சித்தப்பா
chithi|சித்தி
cousin|உறவினர்
friend|நண்பர்
best-friend|உயிர் நண்பர்
neighbour|பக்கத்து வீட்டார்
classmate|வகுப்புத் தோழர்
carer|உதவியாளர்
pet|செல்லப்பிராணி
red|சிவப்பு
blue|நீலம்
yellow|மஞ்சள்
green|பச்சை
orange|ஆரஞ்சு நிறம்
purple|ஊதா
pink|இளஞ்சிவப்பு
brown|பழுப்பு
black|கருப்பு
white|வெள்ளை
grey|சாம்பல் நிறம்
n0|பூஜ்யம்
n1|ஒன்று
n2|இரண்டு
n3|மூன்று
n4|நான்கு
n5|ஐந்து
n6|ஆறு
n7|ஏழு
n8|எட்டு
n9|ஒன்பது
n10|பத்து
n11|பதினொன்று
n12|பன்னிரண்டு
n13|பதின்மூன்று
n14|பதினான்கு
n15|பதினைந்து
n16|பதினாறு
n17|பதினேழு
n18|பதினெட்டு
n19|பத்தொன்பது
n20|இருபது
dog|நாய்||லொள் லொள்
cat|பூனை||மியாவ்
bird|பறவை||கீச் கீச்
fish|மீன்
cow|மாடு||ம்மா
horse|குதிரை
sheep|ஆடு||மே மே
pig|பன்றி
duck|வாத்து||குவாக் குவாக்
hen|கோழி||கொக் கொக்
rabbit|முயல்
mouse|எலி||கீச்
frog|தவளை
monkey|குரங்கு
elephant|யானை
lion|சிங்கம்||கர்ர்
giraffe|ஒட்டகச் சிவிங்கி
bear|கரடி
snake|பாம்பு||ஸ்ஸ்
turtle|ஆமை
butterfly|பட்டாம்பூச்சி
bee|தேனீ||ஸ்ஸ் ஸ்ஸ்
camel|ஒட்டகம்
whale|திமிங்கலம்
owl|ஆந்தை
puppy|நாய்க்குட்டி
kitten|பூனைக்குட்டி||மியாவ்
hamster|வெள்ளெலி
goldfish|தங்கமீன்
parrot|கிளி||கீ கீ
chick|கோழிக்குஞ்சு||கீச் கீச்
walk-dog|நாயோடு நட|நாயோடு நடக்க
feed-pet|உணவு கொடு|உணவு கொடுக்க
stroke|மெதுவாகத் தடவு|மெதுவாகத் தடவ
paw|பாதம்
tail|வால்
vet|விலங்கு மருத்துவர்
nest|கூடு
bowl|தண்ணீர்க் கிண்ணம்
happy|மகிழ்ச்சி
sad|சோகம்
angry|கோபம்
scared|பயம்
tired|சோர்வு
excited|உற்சாகம்
calm|அமைதி
worried|கவலை
sick|உடம்பு சரியில்லை
bored|சலிப்பு
silly|குறும்பு
surprised|ஆச்சரியம்
confused|குழப்பம்
hungry|பசி
thirsty|தாகம்
loved|அன்பு
frustrated|எரிச்சல்
proud|பெருமை
too-loud|சத்தம் அதிகம்
okay|சரி
teacher|ஆசிரியர்
doctor|மருத்துவர்
he|அவன்
she|அவள்
they|அவர்கள்
police|காவலர்
firefighter|தீயணைப்பு வீரர்
apple|ஆப்பிள்
banana|வாழைப்பழம்
orange-f|ஆரஞ்சு
grapes|திராட்சை
strawberry|ஸ்ட்ராபெர்ரி
watermelon|தர்பூசணி
mango|மாம்பழம்
idli|இட்லி
dosa|தோசை
bread|ரொட்டி
rice|சாதம்
noodles|நூடுல்ஸ்
egg|முட்டை
chicken-f|கோழிக்கறி
fish-f|மீன் உணவு
cheese|சீஸ்
soup|சூப்
sandwich|சாண்ட்விச்
pizza|பீட்சா
chips|உருளை வறுவல்
carrot|கேரட்
tomato|தக்காளி
potato|உருளைக்கிழங்கு
corn|சோளம்
flatbread|சப்பாத்தி
curry|குழம்பு
biscuit|பிஸ்கட்
cake|கேக்
ice-cream|ஐஸ்கிரீம்
chocolate|சாக்லேட்
popcorn|பாப்கார்ன்
pancakes|பான்கேக்
water|தண்ணீர்
milk|பால்
juice|பழச்சாறு
tea|தேநீர்
hot-choc|சூடான பானம்
smoothie|குளிர்பானம்
bottle|பால் பாட்டில்
walk|நட|நடக்க
run|ஓடு|ஓட
jump|குதி|குதிக்க
sit|உட்கார்|உட்கார
sleep|தூங்கு|தூங்க
wash|கை கழுவு|கை கழுவ
bath|குளி|குளிக்க
brush|பல் துலக்கு|பல் துலக்க
read|படி|படிக்க
write|எழுது|எழுத
draw|வரை|வரைய
sing|பாடு|பாட|லா லா லா
dance|ஆடு|ஆட
listen|கேள்|கேட்க
swim|நீந்து|நீந்த
climb|ஏறு|ஏற
ride|ஓட்டு|ஓட்ட
throw|எறி|எறிய
push|தள்ளு|தள்ள
hug|கட்டிப்பிடி|கட்டிப்பிடிக்க
talk|பேசு|பேச
think|யோசி|யோசிக்க
wait|காத்திரு|காத்திருக்க
cook|சமை|சமைக்க
clean|சுத்தம் செய்|சுத்தம் செய்ய
watch|டிவி பார்|டிவி பார்க்க
tickle|கிச்சுகிச்சு||கிச்சு கிச்சு
blow|ஊது|ஊத
fast|வேகம்
slow|மெதுவாக
loud|சத்தம்
quiet|அமைதியாக
wet|ஈரம்
clean-d|சுத்தம்
dirty|அழுக்கு
yummy|சுவை
yucky|பிடிக்கவில்லை
funny|வேடிக்கை||ஹா ஹா
new|புதிய
broken|உடைந்தது
heavy|கனம்
light-d|லேசான
same|ஒரே மாதிரி
sharp|கூர்மை
soft|மென்மை
pretty|அழகு
ball|பந்து
teddy|கரடி பொம்மை
bubbles|குமிழிகள்
blocks|கட்டைகள்
puzzle|புதிர்
balloon|பலூன்
kite|பட்டம்
swing|சறுக்கு மரம்
trampoline|குட்டிக்கரணம்
game|விளையாட்டு
tablet|கைபேசி
music|இசை||லா லா லா
drum|மேளம்||டும் டும்
paint|வண்ணம்
book|புத்தகம்
yoyo|யோயோ
robot|ரோபோ
party|கொண்டாட்டம்
home|வீடு
school|பள்ளி
park|பூங்கா
shop|கடை
hospital|மருத்துவமனை
beach|கடற்கரை
outside|வெளியில்
bed|படுக்கை
bathroom|குளியலறை
kitchen|சமையலறை
farm|பண்ணை
zoo|மிருகக்காட்சி சாலை
restaurant|உணவகம்
quiet-place|அமைதியான இடம்
head|தலை
eye|கண்கள்
ear|காது
nose|மூக்கு
mouth|வாய்
teeth|பல்
hand|கை
arm|புஜம்
leg|கால்
foot|பாதம்
tummy|வயிறு
hair|முடி
medicine|மருந்து
headache|தலைவலி
tshirt|டி-சட்டை
trousers|கால்சட்டை
dress|உடை
socks|காலுறை
shoes|காலணி
coat|மேலங்கி
hat|தொப்பி
glasses|கண்ணாடி
gloves|கையுறை
scarf|கழுத்துத்துணி
underwear|உள்ளாடை
headphones|ஹெட்போன்
bag|பை
pencil|பென்சில்
paper|காகிதம்
scissors|கத்தரிக்கோல்
cup|கோப்பை
spoon|கரண்டி
plate|தட்டு
door|கதவு
light|விளக்கு
key|சாவி
phone|தொலைபேசி||ட்ரிங் ட்ரிங்
computer|கணினி
table-lamp|சோபா
tissue|டிஷ்யூ
bin|குப்பைத்தொட்டி
present|பரிசு
flower|பூ
tree|மரம்
circle|வட்டம்
square|சதுரம்
triangle|முக்கோணம்
star|நட்சத்திரம்
heart|இதயம்
diamond|வைரம்
car|கார்||பீப் பீப்
bus|பேருந்து||பாம் பாம்
train|ரயில்||குச்சு குச்சு
plane|விமானம்
bike|மிதிவண்டி||ட்ரிங் ட்ரிங்
boat|படகு
truck|லாரி||பாம் பாம்
fire-engine|தீயணைப்பு வண்டி
ambulance|ஆம்புலன்ஸ்
helicopter|ஹெலிகாப்டர்
rocket|ராக்கெட்||மூன்று, இரண்டு, ஒன்று
tractor|டிராக்டர்
now|இப்போது
later|பிறகு
today|இன்று
tomorrow|நாளை
yesterday|நேற்று
morning|காலை
night|இரவு
sunny|வெயில்
rainy|மழை
windy|காற்று
snowy|பனி
stormy|புயல்
birthday|பிறந்தநாள்||பிறந்தநாள் வாழ்த்துகள்
me|என்னை
my|என்
your|உன்
this|இந்த
the|அந்த
a|ஒரு
to|க்கு
with|உடன்
for|க்காக
under|அடியில்
can|முடியும்
need|தேவை
have|என்னிடம்
see|பார்க்கிறேன்
say|சொல்|சொல்ல
know|தெரியும்
when|எப்போது
why|ஏன்
how|எப்படி
not|இல்லை
please|தயவுசெய்து
thankyou|நன்றி
hello|வணக்கம்
bye|போய் வருகிறேன்
sorry|மன்னிக்கவும்
sun-s|சூரியன்
moon-s|நிலா`
export const TA = Object.fromEntries(W.trim().split('\n').map(l => { const [id, label, inf, snd] = l.split('|'); return [id, { label, inf, snd }] }))
export const TA_ICONS = { the: 'a:word-the-ta', a: 'a:word-a-ta', small: 'a:word-the-ta', abc: 'a:word-abc-ta' }
export const TA_FOLDERS = {
  core: 'முக்கிய சொற்கள்', quick: 'உடனே பேசு', routine: 'என் நாள்', family: 'குடும்பம்', colours: 'நிறங்கள்', numbers: 'எண்கள்', animals: 'விலங்குகள்', pets: 'செல்லப் பிராணிகள்',
  feelings: 'உணர்வுகள்', people: 'மனிதர்கள்', food: 'உணவு', drinks: 'பானங்கள்', actions: 'செயல்கள்', describe: 'விவரி', play: 'விளையாட்டு', places: 'இடங்கள்', body: 'உடல்', clothes: 'உடைகள்', things: 'பொருட்கள்',
  shapes: 'வடிவங்கள்', vehicles: 'வாகனங்கள்', time: 'நேரம், வானிலை', small: 'சிறு சொற்கள்', mine: 'என் சொற்கள்', abc: 'எழுத்து',
}

// Tamil puts the verb last, and "want", "like" and feelings take "to me" (எனக்கு) rather than "I" (நான்).
const TO = { i: 'எனக்கு', you: 'உனக்கு', we: 'எங்களுக்கு', he: 'அவனுக்கு', she: 'அவளுக்கு', they: 'அவர்களுக்கு' }
const LAST = ['want', 'like', 'need', 'dont', 'know'], INF = ['want', 'need', 'dont', 'can']
const feels = w => w.folder === 'feelings' && w.id !== 'okay'
export function inflectTa(words) {
  const has = l => words.some(w => l.includes(w.id)), dative = has([...LAST, 'hurt', 'headache']) || words.some(feels), inf = has(INF)
  return words.map(w => {
    const label = dative && TO[w.id] || inf && TA[w.id]?.inf
    return label && !w.custom && !w.typed ? { ...w, label } : w
  })
}
export function arrangeTa(words) {
  const out = inflectTa(words), last = out.filter(w => LAST.includes(w.id))
  return last.length === 1 && !out.some(w => w.folder === 'quick') ? [...out.filter(w => w !== last[0]), last[0]] : out
}
export const SENTENCES_TA = [
  ['i', 'food', 'want'], ['i', 'drinks', 'want'], ['i', 'animals', 'like'], ['more', 'food', 'want'], ['i', 'play', 'like'], ['i', 'feelings'],
  ['i', 'colours', 'like'], ['animals', 'where'], ['family', 'where'], ['big', 'animals'], ['little', 'pets'],
]
export const SOUNDS_TA = [
  { id: 'ta-pa', letter: 'ப', mouth: 'pop', cue: 'உதடுகளை மூடி, பட்டென்று திற!', words: ['cat', 'ball', 'milk', 'snake'] },
  { id: 'ta-ma', letter: 'ம', mouth: 'hum', cue: 'உதடுகளை மூடி, ம்ம் என்று முனகு.', words: ['mango', 'fish', 'cow', 'tree'] },
  { id: 'ta-a', letter: 'அ', mouth: 'open', cue: 'வாயைத் திறந்து அ என்று சொல்.', words: ['mum', 'dad', 'brother', 'sister'] },
  { id: 'ta-aa', letter: 'ஆ', mouth: 'open', cue: 'வாயை அகலமாகத் திறந்து நீட்டிச் சொல்.', words: ['apple', 'sheep', 'turtle', 'owl'] },
  { id: 'ta-i', letter: 'இ', mouth: 'smile', cue: 'சிரிப்பது போல உதடுகளை விரி.', words: ['n2', 'music', 'night', 'today'] },
  { id: 'ta-u', letter: 'உ', mouth: 'round', cue: 'உதடுகளைச் சிறு வட்டமாகக் குவி.', words: ['sit', 'help', 'dress', 'potato'] },
  { id: 'ta-o', letter: 'ஒ', mouth: 'round', cue: 'உதடுகளை வட்டமாக்கி ஒ என்று சொல்.', words: ['n1', 'n9', 'camel', 'giraffe'] },
  { id: 'ta-va', letter: 'வ', mouth: 'bite', cue: 'மேல் பல்லைக் கீழ் உதட்டின் மேல் லேசாக வை.', words: ['banana', 'duck', 'home', 'mouth'] },
  { id: 'ta-tha', letter: 'த', mouth: 'tongue', cue: 'நாக்கின் நுனியால் மேல் பல்லைத் தொடு.', words: ['water', 'head', 'tomato', 'grandpa'] },
  { id: 'ta-na', letter: 'ந', mouth: 'tip', cue: 'நாக்கைப் பல்லின் பின்னால் வைத்து மூக்கால் சொல்.', words: ['dog', 'moon-s', 'i', 'star'] },
  { id: 'ta-ka', letter: 'க', mouth: 'back', cue: 'நாக்கின் பின்பகுதியை உயர்த்திச் சொல்.', words: ['eye', 'ear', 'hand', 'leg'] },
  { id: 'ta-sa', letter: 'ச', mouth: 'smile', cue: 'பற்களைச் சேர்த்துக் காற்றை மெதுவாக விடு.', words: ['eat', 'lion', 'red', 'sun-s'] },
  { id: 'ta-ya', letter: 'ய', mouth: 'smile', cue: 'சிரித்தபடி நாக்கை நடுவில் உயர்த்து.', words: ['elephant', 'who', 'dog', 'mouth'] },
  { id: 'ta-ta', letter: 'ட', mouth: 'tip', cue: 'நாக்கின் நுனியை மேலே மடித்துத் தட்டு.', words: ['home', 'cow', 'sheep', 'circle'] },
  { id: 'ta-ra', letter: 'ர', mouth: 'tip', cue: 'நாக்கின் நுனியை மேலே மெதுவாக அதிரவிடு.', words: ['bread', 'train', 'robot', 'tree'] },
  { id: 'ta-la', letter: 'ல', mouth: 'tip', cue: 'நாக்கின் நுனியைப் பல்லின் பின்னால் வை.', words: ['milk', 'leg', 'teeth', 'tail'] },
  { id: 'ta-lla', letter: 'ள', mouth: 'tip', cue: 'நாக்கை மேலே மடித்து, நடுவில் தொடு.', words: ['school', 'white', 'listen', 'tomato'] },
  { id: 'ta-zha', letter: 'ழ', mouth: 'back', cue: 'நாக்கைப் பின்னால் மடி. எதையும் தொடாதே.', words: ['banana', 'rainy', 'n7', 'down'] },
]

// Every sentence of the interface, keyed by its English text.
export const UI_TA = {
  'Talk': 'பேசு', 'Learn': 'படி', 'Plan': 'திட்டம்', 'Grown-ups': 'பெரியோர்', 'Main': 'முதன்மை', 'Mynah': 'மைனா',
  'Tap pictures to talk, learn words and practise sounds. How many words to start with?': 'படங்களைத் தொட்டுப் பேசுங்கள், சொற்களைக் கற்றுக்கொள்ளுங்கள், ஒலிகளைப் பயிற்சி செய்யுங்கள். எத்தனை சொற்களுடன் தொடங்கலாம்?',
  '{n} words': '{n} சொற்கள்', 'Just starting': 'இப்போதுதான் தொடக்கம்', 'Finding their way': 'பழகி வருகிறார்', 'Ready for more': 'இன்னும் கற்கத் தயார்',
  'You can change this at any time in Grown-ups. Everything stays on this device.': 'இதைப் பெரியோர் பக்கத்தில் எப்போது வேண்டுமானாலும் மாற்றலாம். எல்லாம் இந்தச் சாதனத்திலேயே இருக்கும்.',
  'Hello! Let’s talk.': 'வணக்கம்! பேசலாம் வா.', 'This device is not saving changes. Free some storage, or leave private browsing.': 'இந்தச் சாதனம் மாற்றங்களைச் சேமிக்கவில்லை. இடத்தைக் காலி செய்யுங்கள், அல்லது தனிப்பட்ட உலாவலை விட்டு வெளியேறுங்கள்.',
  'This device has no Tamil voice, so words may be silent. Add one in the device’s text-to-speech settings, or record your own in Words.': 'இந்தச் சாதனத்தில் தமிழ்க் குரல் இல்லை, அதனால் சத்தம் வராமல் போகலாம். சாதன அமைப்புகளில் (Text-to-speech) தமிழ்க் குரலைச் சேருங்கள், அல்லது சொற்கள் பக்கத்தில் உங்கள் குரலைப் பதிவு செய்யுங்கள்.',
  'Close': 'மூடு', 'Ask a grown-up': 'பெரியவரிடம் கேள்', 'What is {a} × {b}?': '{a} × {b} எவ்வளவு?', 'Not quite. Here is a new one.': 'சரியில்லை. இதோ புதிய கேள்வி.',
  'Type a word': 'சொல்லை எழுது', 'Type or tap letters': 'எழுத்துகளைத் தொடு', 'Delete': 'அழி', 'Add word': 'சொல்லைச் சேர்', 'space': 'இடைவெளி',
  'Say: {x}': 'சொல்: {x}', 'Your sentence is empty': 'வாக்கியம் காலியாக உள்ளது', 'Tap a picture to talk': 'பேச ஒரு படத்தைத் தொடு', 'Undo': 'திரும்பப் பெறு', 'Back': 'பின்', 'Clear': 'அழி', 'Speak': 'பேசு', 'Speak the sentence': 'வாக்கியத்தைப் பேசு', 'Word folders': 'சொல் தொகுப்புகள்',
  'Add photos of the people, food and places this child loves, in Grown-ups, then Words.': 'குழந்தைக்குப் பிடித்த மனிதர்கள், உணவு, இடங்களின் படங்களைச் சேருங்கள்: பெரியோர், பிறகு சொற்கள்.',
  'Meet words': 'சொற்களை அறி', 'Watch, hear and say': 'பார், கேள், சொல்', 'Find it': 'கண்டுபிடி', 'Listen, then tap': 'கேட்டுத் தொடு', 'Match': 'பொருத்து', 'Find the same one': 'இதே போன்றதைக் கண்டுபிடி', 'Make a sentence': 'வாக்கியம் அமை', 'Put words together': 'சொற்களைச் சேர்', 'Speech sounds': 'பேச்சு ஒலிகள்', 'Mouth shapes and practice': 'வாய் அசைவும் பயிற்சியும்',
  'That did not record. Try once more.': 'பதிவாகவில்லை. மீண்டும் முயற்சி செய்.', 'The microphone is off. A grown-up can turn it on in the device settings.': 'மைக் அணைந்துள்ளது. பெரியவர் சாதன அமைப்புகளில் இயக்கலாம்.',
  'Stop': 'நிறுத்து', 'My turn': 'என் முறை', 'Hear me': 'என் குரல்', 'Hear Mynah': 'மைனா குரல்', 'Play {x}': '{x} கேள்', 'Say it': 'சொல்', 'Say it slowly': 'மெதுவாகச் சொல்', '{a} of {b}': '{b} இல் {a}', 'Next': 'அடுத்து',
  'Well done! You finished.': 'அருமை! முடித்துவிட்டாய்.', 'Well done!': 'அருமை!', 'Play again': 'மறுபடியும் விளையாடு', 'All activities': 'எல்லா விளையாட்டுகளும்', 'Find {x}': '{x} எங்கே?', 'Let’s say: {x}': 'நாம் சொல்லலாம்: {x}',
  'Choose a sound': 'ஒலியைத் தேர்ந்தெடு', 'Hear the sound {x}': '{x} ஒலியைக் கேள்', 'Hear it': 'கேள்', 'Slowly': 'மெதுவாக', 'How to': 'எப்படி?', 'Now in words': 'இப்போது சொற்களில்',
  'Most words in this folder are hidden. A grown-up can bring them back in Words.': 'இந்தத் தொகுப்பில் பெரும்பாலான சொற்கள் மறைக்கப்பட்டுள்ளன. பெரியவர் சொற்கள் பக்கத்தில் திரும்பக் காட்டலாம்.',
  'Search words': 'சொல்லைத் தேடு', 'Folder': 'தொகுப்பு', 'No words here yet.': 'இங்கே இன்னும் சொற்கள் இல்லை.', 'Timer': 'நேரம்', 'minutes': 'நிமிடங்கள்', 'Pause': 'இடைநிறுத்து', 'Start': 'தொடங்கு', 'Reset': 'மீட்டமை', '{a} minutes {b} seconds left': '{a} நிமிடம் {b} நொடி மீதம்', 'Time is finished': 'நேரம் முடிந்தது',
  'Done': 'முடிந்தது', 'Change': 'மாற்று', 'First and then': 'முதலில், பிறகு', 'First': 'முதலில்', 'Then': 'பிறகு', 'Choose': 'தேர்ந்தெடு', 'My day': 'என் நாள்', '{x}, finished': '{x}, முடிந்தது',
  'Up': 'மேலே', 'Down': 'கீழே', 'Remove': 'நீக்கு', 'No steps yet. Tap Change to add some.': 'இன்னும் எதுவும் இல்லை. சேர்க்க, மாற்று என்பதைத் தொடுங்கள்.', 'Add a step': 'ஒரு படி சேர்', 'Use the sample day': 'மாதிரி நாளைப் பயன்படுத்து', 'Choose a picture': 'படத்தைத் தேர்ந்தெடு',
  'Settings': 'அமைப்புகள்', 'Words': 'சொற்கள்', 'Goals': 'இலக்குகள்', 'Progress': 'முன்னேற்றம்', 'Children': 'குழந்தைகள்', 'Guide': 'வழிகாட்டி', 'Grown-up pages': 'பெரியவர்கள் பக்கங்கள்', 'My child': 'என் குழந்தை', 'Keep': 'வேண்டாம்',
  'Language': 'மொழி', 'Words, voice and screens for this child': 'இந்தக் குழந்தைக்கான சொற்கள், குரல், திரைகள்', 'Show the English word too': 'ஆங்கிலச் சொல்லையும் காட்டு',
  'Voice': 'குரல்', 'Voice on this device': 'இந்தச் சாதனத்தின் குரல்', 'Anonymous counting': 'பெயரில்லா எண்ணிக்கை', 'Count this device': 'இந்தச் சாதனத்தை எண்ணு',
  'Helps us know how many people use Mynah. Counts only that the app was opened or installed, and its language. Never names, words, photos or recordings.': 'எத்தனை பேர் மைனாவைப் பயன்படுத்துகிறார்கள் என்று அறிய உதவும். செயலி திறக்கப்பட்டதும் நிறுவப்பட்டதும், அதன் மொழியும் மட்டுமே எண்ணப்படும். பெயர், சொல், படம், பதிவு எதுவும் அனுப்பப்படாது.',
  'Install the app': 'செயலியை நிறுவு', 'Install': 'நிறுவு',
  'Puts Mynah on this device’s home screen. It opens full screen and works without internet.': 'மைனாவை இந்தச் சாதனத்தின் முகப்புத் திரையில் வைக்கும். முழுத் திரையில் திறக்கும், இணையம் இல்லாமலும் இயங்கும்.',
  'On iPhone and iPad: tap Share, then “Add to Home Screen”. Always open Mynah from that icon, because words saved there are separate from the browser.': 'iPhone, iPad சாதனங்களில்: Share தொட்டு, “Add to Home Screen” தேர்ந்தெடுங்கள். எப்போதும் அந்தப் படத்திலிருந்தே மைனாவைத் திறங்கள், ஏனெனில் அங்கே சேமிக்கும் சொற்கள் உலாவியில் இருப்பவற்றிலிருந்து தனியானவை.',
  'Best voice on this device': 'சாதனத்தின் சிறந்த குரல்', 'Slow speech': 'மெதுவான பேச்சு', 'Normal speed': 'இயல்பான வேகம்', 'online': 'இணையம்',
  'Says one word at a time and lights up each picture. The turtle on the Talk screen does the same.': 'ஒவ்வொரு சொல்லாகச் சொல்லி, அந்தப் படத்தை ஒளிரச் செய்யும். பேசும் திரையில் உள்ள ஆமையும் இதையே செய்யும்.',
  'For a more natural voice: on iPhone and iPad, Settings, Accessibility, Spoken Content, Voices, then download one marked Enhanced or Premium. On Android, Settings, Text-to-speech, install voice data. Voices with ★ sound best. Online voices send the words to their provider.': 'இன்னும் இயல்பான குரலுக்கு: iPhone, iPad சாதனங்களில் Settings, Accessibility, Spoken Content, Voices சென்று Enhanced அல்லது Premium குரலைப் பதிவிறக்குங்கள். Android சாதனங்களில் Settings, Text-to-speech சென்று குரல் தரவை நிறுவுங்கள். ★ உள்ள குரல்கள் சிறந்தவை. இணையக் குரல்கள் சொற்களை அவற்றின் வழங்குநருக்கு அனுப்பும்.',
  'Hello, this is my voice': 'வணக்கம், இது என் குரல்', 'No voices found. Add one in your device settings, under Text-to-speech or Spoken Content.': 'குரல் எதுவும் இல்லை. சாதன அமைப்புகளில் Text-to-speech அல்லது Spoken Content பகுதியில் சேருங்கள்.',
  'Speed': 'வேகம்', 'Slow': 'மெதுவாக', 'Fast': 'வேகம்', 'Pitch': 'சுருதி', 'Deep': 'தாழ்வு', 'High': 'உயர்வு', 'Test the voice': 'குரலைச் சோதி', 'I want to play with the ball': 'எனக்குப் பந்து விளையாட வேண்டும்',
  'Talk screen': 'பேசும் திரை', 'Main words shown': 'காட்டும் முக்கிய சொற்கள்', 'Words never move when you add more, so learned reaching stays right.': 'சொற்களைக் கூட்டினாலும் இடம் மாறாது, அதனால் பழகிய இடம் அப்படியே இருக்கும்.', 'Pictures in a row': 'ஒரு வரிசையில் படங்கள்', 'Auto': 'தானாக', 'Tiles show': 'கட்டங்களில் காட்டு', 'Picture and word': 'படமும் சொல்லும்', 'Picture': 'படம்', 'Word': 'சொல்',
  'Say each word when tapped': 'தொட்டவுடன் சொல்லைச் சொல்', 'Return to main words after each pick': 'தேர்ந்ததும் முக்கிய சொற்களுக்குத் திரும்பு', 'Clear the sentence after speaking': 'பேசிய பிறகு வாக்கியத்தை அழி',
  'Touch': 'தொடுதல்', 'Hold a picture to choose it': 'தேர்ந்தெடுக்கப் படத்தை அழுத்திப் பிடி', 'Helps when hands brush the screen on the way.': 'கை தவறுதலாகத் திரையில் படும்போது உதவும்.', 'Tap': 'தொடு', 'Ignore repeated taps for': 'மீண்டும் தொடுவதைப் புறக்கணி', 'Off': 'இல்லை', '0.3 s': '0.3 நொடி', '0.6 s': '0.6 நொடி', '1 s': '1 நொடி', '0.8 s': '0.8 நொடி', '1.5 s': '1.5 நொடி',
  'Senses': 'புலன்கள்', 'Movement': 'அசைவு', 'Playful': 'துடிப்பு', 'Calm': 'அமைதி', 'Still': 'அசையாது', 'Colours': 'நிறங்கள்', 'Bright': 'பிரகாசம்', 'Dim': 'மங்கல்', 'High contrast': 'தெளிவான வேறுபாடு', 'Soft chimes': 'மென்மையான மணியோசை', 'Choices in Find it and Match': 'கண்டுபிடி, பொருத்து விளையாட்டில் தேர்வுகள்',
  'Your own voice': 'உங்கள் குரல்', 'Record': 'பதிவு செய்', 'Record again': 'மீண்டும் பதிவு செய்', 'Recording is not available here.': 'இங்கே பதிவு செய்ய முடியாது.', 'Play': 'கேள்', 'The microphone is not available. Allow it in the device settings.': 'மைக் கிடைக்கவில்லை. சாதன அமைப்புகளில் அனுமதியுங்கள்.',
  'Add a word': 'சொல் சேர்', 'Change word': 'சொல்லை மாற்று', 'New word': 'புதிய சொல்', 'Say it as (optional)': 'உச்சரிப்பு (விருப்பம்)', 'Take photo': 'படம் எடு', 'Choose photo': 'படத்தைத் தேர்வு செய்', 'Use a symbol': 'சின்னம் பயன்படுத்து', 'That picture could not be opened. Try a JPEG or PNG.': 'அந்தப் படத்தைத் திறக்க முடியவில்லை. JPEG அல்லது PNG முயலுங்கள்.', 'Colour group': 'நிறக் குழு', 'Save': 'சேமி', 'Delete this word?': 'இந்தச் சொல்லை அழிக்கவா?', 'Delete word': 'சொல்லை அழி', 'Choose a symbol': 'சின்னத்தைத் தேர்ந்தெடு',
  'Add your own words with photos, record a familiar voice, or hide words that are too much for now. A hidden word leaves its space empty, so the others stay put.': 'உங்கள் படங்களுடன் சொற்களைச் சேருங்கள், பழகிய குரலைப் பதிவு செய்யுங்கள், அல்லது இப்போது தேவையில்லாத சொற்களை மறையுங்கள். மறைத்த சொல்லின் இடம் காலியாக இருக்கும், மற்றவை நகராது.',
  'Edit': 'திருத்து', 'Show': 'காட்டு', 'Hide': 'மறை', 'Nothing here yet. Start with a photo of someone the child loves.': 'இங்கே இன்னும் எதுவும் இல்லை. குழந்தைக்குப் பிடித்த ஒருவரின் படத்துடன் தொடங்குங்கள்.',
  'For therapists and teachers: write a goal, then tally each try during a session.': 'பயிற்சியாளர், ஆசிரியர்களுக்கு: ஓர் இலக்கை எழுதி, ஒவ்வொரு முயற்சியையும் குறியுங்கள்.', 'New goal': 'புதிய இலக்கு', 'Asks for “more” with two words': '“இன்னும்” என்று இரண்டு சொற்களில் கேட்பது', 'Add goal': 'இலக்கைச் சேர்', 'No goals yet. Add one from the child’s plan.': 'இன்னும் இலக்குகள் இல்லை. ஒன்றைச் சேருங்கள்.',
  'On their own': 'தானாகவே', 'With help': 'உதவியுடன்', 'Not yet': 'இன்னும் இல்லை', 'Today:': 'இன்று:', 'So far:': 'இதுவரை:', 'no tries yet': 'இன்னும் முயற்சிகள் இல்லை', '{a} of {n} on their own ({p}%), {h} with help': '{n} முயற்சிகளில் {a} தானாகவே ({p}%), {h} உதவியுடன்', 'Delete this goal and its tallies?': 'இந்த இலக்கையும் குறிப்புகளையும் அழிக்கவா?', 'Delete goal': 'இலக்கை அழி',
  'Your spreadsheet file is ready to save.': 'உங்கள் விரிதாள் கோப்பு தயார்.', 'The file could not be saved on this device.': 'கோப்பை இந்தச் சாதனத்தில் சேமிக்க முடியவில்லை.', 'Progress for {x}': '{x} – முன்னேற்றம்', 'Words tapped in the last 7 days': 'கடந்த 7 நாட்களில் தொட்ட சொற்கள்', 'Different words used, ever': 'இதுவரை பயன்படுத்திய வெவ்வேறு சொற்கள்', 'Days used in the last 7': 'கடந்த 7 நாட்களில் பயன்படுத்திய நாட்கள்', 'Activities, all time': 'விளையாட்டுகள், இதுவரை', 'Activity': 'விளையாட்டு', 'First try': 'முதல் முயற்சி', 'Most used words': 'அதிகம் பயன்படுத்திய சொற்கள்', 'Times': 'முறை', 'Deleted word': 'அழித்த சொல்', 'Words will appear here once the Talk screen is used.': 'பேசும் திரையைப் பயன்படுத்தியதும் சொற்கள் இங்கே வரும்.', 'Save as spreadsheet (CSV)': 'விரிதாளாகச் சேமி (CSV)', 'These counts stay on this device. Tapping counts include adults showing the way.': 'இந்த எண்ணிக்கைகள் இந்தச் சாதனத்திலேயே இருக்கும். பெரியவர்கள் தொட்டுக் காட்டியதும் இதில் சேரும்.',
  'Your backup file is ready. Keep it somewhere safe: it holds photos and recordings.': 'காப்புக் கோப்பு தயார். பாதுகாப்பாக வையுங்கள்: அதில் படங்களும் குரல் பதிவுகளும் உள்ளன.', 'The backup could not be saved on this device.': 'காப்புக் கோப்பை இந்தச் சாதனத்தில் சேமிக்க முடியவில்லை.', 'Everything from the backup is back.': 'காப்பில் இருந்த அனைத்தும் திரும்ப வந்துவிட்டன.', 'That file is not a Mynah backup.': 'அது மைனா காப்புக் கோப்பு அல்ல.', 'This backup is damaged, so nothing was changed.': 'இந்தக் காப்புக் கோப்பு சேதமடைந்துள்ளது, அதனால் எதுவும் மாற்றப்படவில்லை.',
  'Each child has their own words, voice, goals and settings.': 'ஒவ்வொரு குழந்தைக்கும் தனிச் சொற்கள், குரல், இலக்குகள், அமைப்புகள் உண்டு.', 'Add a child': 'குழந்தையைச் சேர்', 'First name or nickname': 'பெயர் அல்லது செல்லப்பெயர்', 'Skin colour of people and hands': 'மனிதர்கள், கைகளின் தோல் நிறம்', 'Skin colour {n}': 'தோல் நிறம் {n}', 'Delete {x} and all their words and goals?': '{x} – எல்லாச் சொற்களையும் இலக்குகளையும் அழிக்கவா?', 'Delete this child': 'இந்தக் குழந்தையை அழி',
  'Backup': 'காப்பு', 'A child’s voice should never be lost with a device. Save a backup after big changes, and use it to move to another tablet or phone.': 'சாதனம் தொலைந்தாலும் குழந்தையின் குரல் தொலையக்கூடாது. பெரிய மாற்றங்களுக்குப் பிறகு காப்பு எடுங்கள். வேறு சாதனத்துக்கு மாறவும் இதைப் பயன்படுத்தலாம்.', 'Save a backup': 'காப்பைச் சேமி', 'Open a backup': 'காப்பைத் திற', 'Replace everything on this device with this backup? Children in it: {n}': 'இந்தச் சாதனத்தில் உள்ள அனைத்தையும் இந்தக் காப்பால் மாற்றவா? இதில் உள்ள குழந்தைகள்: {n}', 'Replace': 'மாற்று', 'Cancel': 'வேண்டாம்',
  'Erase': 'அழித்தல்', 'Removes every child, photo, recording and tally from this device.': 'எல்லாக் குழந்தைகள், படங்கள், பதிவுகள், குறிப்புகளையும் இந்தச் சாதனத்திலிருந்து நீக்கும்.', 'Erase everything?': 'எல்லாவற்றையும் அழிக்கவா?', 'Erase all data': 'எல்லாத் தரவையும் அழி',
  'People words': 'மனிதர் சொற்கள்', 'Doing words': 'வினைச் சொற்கள்', 'Describing words': 'விவரிக்கும் சொற்கள்', 'Naming words': 'பெயர்ச் சொற்கள்', 'Social words': 'பழகும் சொற்கள்', 'Question words': 'கேள்விச் சொற்கள்', 'Place words': 'இடச் சொற்கள்', 'Stop and no words': 'மறுப்புச் சொற்கள்', 'Little words': 'சிறு சொற்கள்',
}
