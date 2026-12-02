export type Product={id:string;slug:string;brand:string;name:string;price:number;category:string;tag:string;image:string;description:string;styleNotes:string;rotationNotes:string;details:string[];colors:string[];sizes:string[];stock?:Record<string,number>};
const catalog:Record<string,string[]>={
Nike:["Air Force 1 '07","Dunk Low","Air Max 90","Air Max 95","P-6000","Zoom Vomero 5","Cortez","Pegasus 41","V2K Run","Blazer Mid '77"],
Adidas:["Samba OG","Gazelle Indoor","Campus 00s","Superstar","Stan Smith","Handball Spezial","SL 72 OG","Forum Low","Ultraboost 5X","Adizero EVO SL"],
Jordan:["Air Jordan 1 High OG","Air Jordan 1 Low","Air Jordan 3 Retro","Air Jordan 4 Retro","Air Jordan 5 Retro","Air Jordan 6 Retro","Air Jordan 11 Retro","Air Jordan 12 Retro","Air Jordan 1 Mid","Jordan Spizike Low"],
"New Balance":["9060","2002R","1906R","530","550","574","990v6","1000","991v2","327"],
ASICS:["GEL-KAYANO 14","GEL-NYC","GEL-1130","GT-2160","GEL-NIMBUS 10.1","GEL-QUANTUM 360","GEL-LYTE III","GEL-CUMULUS 16","GEL-VENTURE 6","NOVABLAST 5"],
Puma:["Speedcat OG","Palermo","Suede Classic","Mostro","RS-X","Velophasis","Easy Rider","Future Rider","MB.04","Deviate NITRO 3"],
Salomon:["XT-6","ACS Pro","XT-4 OG","XT-Whisper","Speedcross 6","XT-6 Expanse","XA Pro 3D","XT-Quest","Aero Glide 3","Genesis"],
Converse:["Chuck Taylor All Star High","Chuck Taylor All Star Low","Chuck 70 High","Chuck 70 Low","Run Star Hike","Run Star Legacy CX","Weapon","One Star Pro","CONS AS-1 Pro","Chuck Taylor All Star Cruise"],
Vans:["Old Skool","SK8-Hi","Authentic","Classic Slip-On","Era","Knu Skool","Old Skool 36+","Half Cab","Skate Old Skool","UltraRange EXO"],
HOKA:["Clifton 10","Bondi 9","Speedgoat 6","Mach 6","Transport","Arahi 7","Gaviota 5","Challenger 7","Rocket X 2","Mafate Speed 4"]};
const imageFolders:Record<string,string>={Nike:'Nike',Adidas:'Adidas',Jordan:'Jordan','New Balance':'New Balance',ASICS:'ASICS',Puma:'Puma',Salomon:'Salomon',Converse:'Converse',Vans:'Vans',HOKA:'HOKA'};
const prices:Record<string,number>={Nike:285000,Adidas:245000,Jordan:390000,'New Balance':265000,ASICS:240000,Puma:210000,Salomon:310000,Converse:155000,Vans:165000,HOKA:295000};

const transparentProductImages:Record<string,string>={
  'Nike|Air Max 90':'/assets/Products/Nike/4.png',
  'Adidas|Samba OG':'/assets/Products/Adidas/1.png',
  'Jordan|Air Jordan 4 Retro':'/assets/Products/Jordan/4.png',
  'New Balance|9060':'/assets/Products/New Balance/1.png',
  'ASICS|GEL-KAYANO 14':'/assets/Products/ASICS/1.png',
  'Puma|Speedcat OG':'/assets/Products/Puma/1.png',
  'Salomon|XT-6':'/assets/Products/Salomon/1.png',
  'HOKA|Clifton 10':'/assets/Products/HOKA/1.png'
};

// Visually verified corrections: the supplied folders are not always in the same order as the model list.
// Models with no matching photograph in the supplied assets are listed in docs/ASSET-AUDIT.md instead of being silently re-mapped.
const imageCorrections:Record<string,string>={
  'Nike|Dunk Low':'/assets/Products/Nike/3.jpg',
  'Converse|Chuck Taylor All Star High':'/assets/Products/Converse/2.jpg',
  'Converse|Chuck Taylor All Star Low':'/assets/Products/Converse/3.jpg',
  'Converse|Chuck 70 High':'/assets/Products/Converse/4.jpg',
  'Converse|Weapon':'/assets/Products/Converse/1.jpg',
  'Converse|Chuck Taylor All Star Cruise':'/assets/Products/Converse/7%20(2).jpg',
  'Converse|One Star Pro':'/assets/Products/Converse/9.jpg',
  'Converse|CONS AS-1 Pro':'/assets/Products/Converse/8%20(2).jpg',
  'Vans|Authentic':'/assets/Products/Vans/4.jpg',
  'Vans|Classic Slip-On':'/assets/Products/Vans/3.jpg'
};
const modelStories:Record<string,string[]>={
Nike:[
"A foundational court shape that has travelled far beyond its original setting. The Air Force 1 '07 brings a clean, confident profile to everyday dressing, giving simple outfits a recognisable point of focus.",
"The Dunk Low carries basketball-era proportions into a streetwear staple. Its low-cut outline makes it easy to work into a rotation built around denim, relaxed tailoring and everyday layers.",
"The Air Max 90 balances a recognisable athletic outline with a layered, graphic presence. It is a natural choice when an outfit needs a little structure without losing its casual edge.",
"The Air Max 95 is all about visual movement: layered lines, a sculpted profile and a shape that reads from across the room. It gives pared-back looks a stronger silhouette.",
"The P-6000 draws on early-2000s running design for a technical, layered look. Its visual complexity works especially well with loose trousers, track-inspired pieces and modern everyday uniforms.",
"The Zoom Vomero 5 has the considered, technical character of a performance runner with a place in contemporary street style. It brings texture and detail to an otherwise minimal rotation.",
"The Cortez is a lesson in restraint: a slim, familiar profile with a strong place in sneaker history. It suits uncomplicated outfits and gives wider silhouettes a lighter counterpoint.",
"The Pegasus 41 sits in the everyday-running conversation, with a purposeful athletic look that moves naturally between training-inspired styling and daily wear.",
"The V2K Run revisits the visual language of turn-of-the-century running shoes. Its layered construction and nostalgic proportions make it a statement piece for modern casual dressing.",
"The Blazer Mid '77 has a high-top shape with a clean, vintage-sport attitude. It adds height and structure to relaxed denim, straight-leg trousers and simple everyday layers."
],
Adidas:[
"The Samba OG began on indoor courts and found a lasting place in everyday style. Its low profile and understated attitude make it one of the easiest silhouettes to build a rotation around.",
"The Gazelle Indoor keeps the spirit of terrace culture close, with a compact profile that feels equally at home with denim, track pants and relaxed tailoring.",
"The Campus 00s leans into a fuller, skate-influenced proportion. It brings weight and attitude to loose fits, wide-leg trousers and casual layered looks.",
"The Superstar is an unmistakable streetwear classic. Its recognisable front profile gives even the simplest outfit a clear point of identity.",
"The Stan Smith is defined by a quiet, pared-back shape. It is the clean option in a rotation: easy to pair, easy to repeat and never dependent on a loud outfit.",
"The Handball Spezial carries a court-born profile into terrace and everyday culture. Its low shape and considered proportions work especially well with straight denim and relaxed sportswear.",
"The SL 72 OG brings a lightweight retro-running mood to the everyday wardrobe. Its streamlined profile is a natural match for shorts, relaxed denim and sport-inspired layers.",
"The Forum Low takes its cues from basketball heritage, translating a court silhouette into a grounded everyday option with a confident presence.",
"The Ultraboost 5X has a contemporary performance-running identity. Its athletic character suits movement-led wardrobes and outfits built around technical or sportswear pieces.",
"The Adizero EVO SL brings race-day visual energy into a modern running silhouette. It is the performance-minded choice for a rotation that favours speed-inspired design."
],
Jordan:[
"The Air Jordan 1 High OG is a defining basketball silhouette with a place far beyond the court. Its high profile and cultural history make it a natural centrepiece for a considered sneaker rotation.",
"The Air Jordan 1 Low keeps the familiar Jordan shape in a more understated, low-cut form. It works across everyday outfits without losing its unmistakable basketball identity.",
"The Air Jordan 3 Retro is recognised for its sculptural shape and unmistakable design language. It brings heritage and presence to simple, well-edited outfits.",
"The Air Jordan 4 Retro has a bold, architectural profile that stands on its own. Build the outfit around the shoe and let its shape do the talking.",
"The Air Jordan 5 Retro brings a distinctive, high-energy basketball look to the rotation. Its profile feels strongest with relaxed trousers and uncomplicated streetwear layers.",
"The Air Jordan 6 Retro carries a strong court-era identity and a sculpted outline. It is a statement choice for anyone who likes heritage sneakers with real visual weight.",
"The Air Jordan 11 Retro is known for a polished, unmistakable presence. It shifts easily between sport references and more elevated casual styling.",
"The Air Jordan 12 Retro has a structured, confident shape rooted in basketball design. Its strong lines make it a natural focal point in a restrained outfit.",
"The Air Jordan 1 Mid offers the familiar high-top Jordan attitude in a versatile mid-cut profile. It is an easy entry into court-inspired everyday styling.",
"The Jordan Spizike Low brings together several strands of Jordan design history in one expressive silhouette. It suits a rotation that values recognisable details and a little more character."
],
'New Balance':[
"The 9060 pushes familiar running references into a more expressive, sculptural shape. Its volume gives relaxed outfits a strong foundation and makes it a natural statement for everyday wear.",
"The 2002R has a layered, technical-running character with a distinctly everyday point of view. It is an easy match for loose denim, soft tailoring and understated streetwear.",
"The 1906R brings a detailed performance-inspired profile into contemporary rotation culture. Its layered look adds texture without requiring the rest of the outfit to compete.",
"The 530 keeps a clean retro-running attitude with a versatile everyday shape. It is a dependable option for simple outfits and repeat wear.",
"The 550 takes a court-inspired profile and gives it an easy place in modern casual dressing. Its shape works particularly well with straight denim and relaxed, clean layers.",
"The 574 is a familiar everyday silhouette with an uncomplicated, versatile character. It belongs in a rotation built around comfort-minded casual style and repeatable outfits.",
"The 990v6 represents a refined approach to performance heritage. Its considered profile and understated confidence make it suited to elevated everyday dressing.",
"The 1000 revisits a distinctive turn-of-the-century running look. Its technical lines and layered appearance bring a deliberate retro-futurist note to casual outfits.",
"The 991v2 has a measured, premium-running character with a balanced profile. It is an understated choice for wardrobes that favour texture, proportion and thoughtful details.",
"The 327 reworks archive running inspiration into a bold, recognisable shape. Its graphic profile gives simple everyday looks a little more movement."
],
ASICS:[
"The GEL-KAYANO 14 brings a recognisable technical-running look into everyday sneaker culture. Its layered profile is ideal for outfits that mix performance references with relaxed proportions.",
"The GEL-NYC combines archive-inspired running cues in a contemporary everyday silhouette. It adds technical texture to simple outfits while remaining easy to style.",
"The GEL-1130 has a nostalgic runner profile with a practical, everyday attitude. Its visual layers work naturally with relaxed trousers and sport-inspired pieces.",
"The GT-2160 leans into early-2000s performance design, giving the rotation a technical, directional feel. Pair it with clean basics and let the detailing stand out.",
"The GEL-NIMBUS 10.1 revisits a distinctive running-era aesthetic. Its layered form brings a considered performance reference to modern casual dressing.",
"The GEL-QUANTUM 360 makes a strong visual statement through its technical, engineered-looking profile. It suits wardrobes that lean into contemporary sportswear and bold proportions.",
"The GEL-LYTE III is an archive-minded silhouette with a recognisable place in running and sneaker culture. Its character rewards simple styling and a little room around the shape.",
"The GEL-CUMULUS 16 brings a classic performance-running mood into an everyday context. Its athletic identity works well with technical layers and uncomplicated casual pieces.",
"The GEL-VENTURE 6 has an outdoor-influenced running profile that feels at home beyond the pavement. It gives utility-led outfits a grounded, functional visual direction.",
"The NOVABLAST 5 has a modern running identity with an energetic, forward-looking shape. It is a natural fit for a rotation that puts movement and performance style first."
],
Puma:[
"The Speedcat OG carries a motorsport-inspired low profile with a sharp, close-to-the-ground attitude. Its streamlined shape pairs naturally with relaxed denim, track pants and minimal layers.",
"The Palermo brings terrace culture into a clean everyday silhouette. It is an easy choice for outfits that balance sport references with casual, considered styling.",
"The Suede Classic is built around a simple, enduring profile. Its straightforward shape makes it a reliable anchor for everyday outfits and personal styling.",
"The Mostro has an unmistakably unconventional shape that gives an outfit immediate direction. Keep the rest of the look restrained and let the silhouette lead.",
"The RS-X takes a bold, layered approach to retro-futurist sneaker design. It works best with relaxed proportions and pieces that share its confident energy.",
"The Velophasis revisits performance-era design with a layered, technical look. It brings depth and movement to a modern streetwear rotation.",
"The Easy Rider has a vintage running mood and a relaxed everyday character. It is well suited to simple casual fits, denim and understated sportswear.",
"The Future Rider updates a retro-running point of view with a lively, contemporary presence. Its profile adds energy to straightforward everyday combinations.",
"The MB.04 brings basketball energy and expressive design into a statement court silhouette. It is made for outfits that are comfortable being noticed.",
"The Deviate NITRO 3 sits firmly in the performance-running conversation. Its athletic profile suits a movement-first wardrobe and training-inspired everyday styling."
],
Salomon:[
"The XT-6 is a defining technical-trail silhouette that has become a fixture in contemporary street style. Its purposeful lines work with utility layers, wide trousers and clean modern basics.",
"The ACS Pro has a technical, structured appearance rooted in outdoor design. It brings a functional visual language to city outfits and utility-led styling.",
"The XT-4 OG carries a trail-inspired profile with a strong technical identity. Its layered shape is a natural match for outdoor references and modern everyday uniforms.",
"The XT-Whisper offers a more streamlined expression of Salomon's technical design language. It brings a directional, considered edge to everyday styling.",
"The Speedcross 6 has an unmistakably trail-focused attitude. Its outdoor character suits utility clothing, technical layers and routes that move beyond the expected.",
"The XT-6 Expanse takes the recognisable XT-6 direction into a more relaxed visual expression. It is a versatile choice for technical streetwear and everyday movement.",
"The XA Pro 3D is shaped by outdoor utility and a practical design language. It gives everyday outfits a purposeful, trail-inspired edge.",
"The XT-Quest brings a more substantial outdoor profile to the rotation. Its visual weight pairs well with relaxed trousers and functional layers.",
"The Aero Glide 3 has a contemporary running identity with a clean, movement-led look. It belongs in a rotation that moves between training references and daily use.",
"The Genesis draws on trail-running design for an adventurous, technical character. It is a natural partner for utility styling and a wardrobe built around movement."
],
Converse:[
"The Chuck Taylor All Star High is an enduring canvas high-top with a place in music, sport and street culture. Its familiar shape gives almost any casual outfit a clear foundation.",
"The Chuck Taylor All Star Low keeps the same unmistakable spirit in a lighter low-cut profile. It is an easy everyday option for denim, shorts and relaxed basics.",
"The Chuck 70 High revisits the classic high-top with a more considered, heritage-led attitude. It works as a timeless anchor for outfits built around personal expression.",
"The Chuck 70 Low offers a familiar low-top outline with a vintage-minded point of view. Keep it simple with straight denim, relaxed trousers or everyday layers.",
"The Run Star Hike gives the familiar Converse canvas language a more expressive, elevated shape. It is the statement option for outfits that welcome a little contrast.",
"The Run Star Legacy CX pushes the classic canvas sneaker into a more contemporary, sculptural direction. Its distinctive outline gives simple styling a fresh point of focus.",
"The Weapon draws on basketball heritage with a strong, court-inspired profile. It brings a vintage sports reference into modern casual dressing.",
"The One Star Pro has a skate-rooted identity and a straightforward low-profile shape. It suits relaxed, understated outfits and everyday creative expression.",
"The CONS AS-1 Pro takes its place in skate culture with a focused, low-profile attitude. Its visual character pairs naturally with loose denim and skate-inspired layers.",
"The Chuck Taylor All Star Cruise reworks a familiar Converse idea with a more contemporary, expressive feel. It gives a classic casual rotation a different point of view."
],
Vans:[
"The Old Skool is a defining skate silhouette with a recognisable side profile. It works across denim, workwear and everyday streetwear without losing its original attitude.",
"The SK8-Hi brings a high-top skate profile with a strong visual line. It adds structure to loose trousers and gives simple outfits a confident edge.",
"The Authentic keeps things direct: a low-profile skate classic with an uncomplicated everyday shape. It is a natural choice for repeat wear and personal styling.",
"The Classic Slip-On is built around ease and a familiar skate-culture identity. Its simple profile makes it an effortless addition to casual wardrobes.",
"The Era carries a laid-back skate heritage with a clean, low-cut shape. It is easy to wear with relaxed denim, shorts and uncomplicated layers.",
"The Knu Skool revisits a fuller, more expressive skate-era proportion. Its bold shape pairs naturally with wide-leg trousers and oversized streetwear.",
"The Old Skool 36+ gives the familiar Old Skool direction a more pronounced, contemporary presence. It suits a rotation that values skate heritage with a fresh proportion.",
"The Half Cab has a strong place in skate history and a distinctive mid-cut outline. Its grounded profile works with loose fits and utility-minded casual dressing.",
"The Skate Old Skool keeps the iconic shape close to its skateboarding roots. It is a straightforward option for everyday outfits with a practical, street-led attitude.",
"The UltraRange EXO brings an outdoor-influenced, movement-ready look to the Vans rotation. Its versatile character suits travel days, casual movement and relaxed styling."
],
HOKA:[
"The Clifton 10 is a modern road-running silhouette with a clean, movement-focused identity. Its athletic look works for training-inspired outfits and everyday wardrobes built around comfort-minded style.",
"The Bondi 9 has a substantial running profile and a recognisable, cushioned visual character. It makes a confident statement with technical layers and relaxed everyday fits.",
"The Speedgoat 6 brings trail-running energy to a purposeful outdoor silhouette. It belongs in a rotation shaped by movement, utility and time beyond the city grid.",
"The Mach 6 has a streamlined performance-running character. Its focused profile suits a wardrobe that favours light visual lines and sport-inspired simplicity.",
"The Transport is designed around the crossover between everyday movement and outdoor utility. Its practical visual language fits travel, city days and functional casual styling.",
"The Arahi 7 has a structured road-running identity with a clean athletic profile. It is a natural choice for a rotation that prioritises movement-led design.",
"The Gaviota 5 brings a substantial, performance-minded presence to everyday running style. Its shape works well with technical clothing and relaxed proportions.",
"The Challenger 7 sits between road and trail in its visual direction. It gives casual outfits an outdoor-ready edge without leaning into overly technical styling.",
"The Rocket X 2 has a race-focused silhouette with a sharp, forward-moving look. It suits performance-led wardrobes and outfits inspired by competitive running.",
"The Mafate Speed 4 carries a rugged trail-running attitude with a distinctive outdoor profile. It is a strong choice for utility layers and a rotation built around exploration."
]};
const brandVoice:Record<string,string>={Nike:'sport heritage with a sharp, contemporary edge',Adidas:'terrace culture, sport heritage and everyday restraint',Jordan:'basketball heritage and expressive street culture','New Balance':'considered running heritage and understated everyday style',ASICS:'technical running references and modern city styling',Puma:'sport history, motorsport energy and expressive design',Salomon:'technical outdoor design and movement beyond the city',Converse:'creative culture, canvas heritage and individual expression',Vans:'skate culture, utility and uncomplicated self-expression',HOKA:'movement-led performance design and outdoor-minded versatility'};
const styleByCategory:Record<string,string>={Lifestyle:'An everyday rotation piece; style it with straight denim, relaxed trousers or pared-back layers.',Running:'A movement-led option; pair it with technical separates, track-inspired pieces or clean everyday basics.',Basketball:'A court-influenced statement; let the shape lead with relaxed denim and simple layers.',Classics:'A timeless wardrobe anchor; keep the styling direct and let the familiar silhouette do the work.',Outdoor:'An outdoor-minded choice; combine it with utility layers, relaxed fits and functional textures.',Skate:'A skate-rooted option; wear it with loose denim, workwear shapes and easy layers.'};
const productCopy=(brand:string,name:string,i:number)=>{const cat=category(brand,i);const story=modelStories[brand][i];return {description:`${story}\n\nSelected by Kicks and Co. for a rotation that values shape, culture and considered everyday style. ${brand} brings ${brandVoice[brand]} to this edit.`,styleNotes:styleByCategory[cat],rotationNotes:`THE ROTATION NOTE — ${name} works best when the rest of the look gives its silhouette room. Start with one strong proportion, keep the palette intentional and build outward from the sneaker.`,details:[`BRAND / ${brand.toUpperCase()}`,`CATEGORY / ${cat.toUpperCase()}`,`STYLE DIRECTION / ${brandVoice[brand]}`,`SIZING / Select your usual EU size as a starting point; consult the size guide and the brand's current fit guidance before ordering.`]}};
const category=(brand:string,i:number)=>brand==='Salomon'||brand==='HOKA'?'Outdoor':brand==='Jordan'&&i%3===0?'Basketball':brand==='ASICS'||brand==='Nike'&&[5,7,8].includes(i)?'Running':brand==='Vans'?'Skate':brand==='Converse'?'Classics':'Lifestyle';
export const brands=Object.keys(catalog);
export const products:Product[]=Object.entries(catalog).flatMap(([brand,names])=>names.map((name,i)=>{const copy=productCopy(brand,name,i);return {id:`${brand.toLowerCase().replaceAll(' ','-')}-${i+1}`,slug:`${brand.toLowerCase().replaceAll(' ','-')}-${name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}`,brand,name,price:prices[brand]+(i%4)*10000,category:category(brand,i),tag:i===0?'FEATURED':i===1?'NEW':'',image:imageCorrections[`${brand}|${name}`]||transparentProductImages[`${brand}|${name}`]||`/assets/Products/${imageFolders[brand]}/${i<6?i+1:i===6?'7%20(2)':i===7?'8%20(2)':i+1}.jpg`,...copy,colors:['Core / assorted'],sizes:['EU 39','EU 40','EU 41','EU 42','EU 43','EU 44','EU 45']};}));
export const collections=[{slug:'daily',name:'THE DAILY ROTATION',description:'The pairs that make getting dressed effortless.',tone:'warm'},{slug:'court',name:'COURT CULTURE',description:'Heritage icons, court energy and statement pairs.',tone:'red'},{slug:'grid',name:'OFF THE GRID',description:'Performance-led silhouettes for movement beyond the expected.',tone:'blue'},{slug:'classic',name:'THE CLASSICS',description:'The silhouettes that never leave the culture.',tone:'sand'}];
export const money=(n:number)=>`₦${n.toLocaleString('en-NG')}`;

export const brandIntroductions:Record<string,string>={
Nike:'A broad edit of court icons, running references and everyday forms. Nike brings sport heritage into a rotation shaped by movement, expression and familiar silhouettes.',
Adidas:'Terrace culture, sport heritage and everyday restraint. Explore low-profile icons, court references and modern performance forms with a lasting place in sneaker culture.',
Jordan:'Basketball heritage with a voice that reaches far beyond the court. This edit brings together recognisable Jordan forms and expressive silhouettes rooted in sport and street culture.',
'New Balance':'Considered running heritage and understated everyday style. Discover layered runners, court-inspired classics and thoughtful proportions for a balanced rotation.',
ASICS:'Technical running references translated into modern city style. Explore archive-inspired runners, performance-led forms and detailed silhouettes.',
Puma:'Sport history, motorsport energy and expressive design. From streamlined low profiles to bold performance shapes, this edit moves across different sides of the Puma identity.',
Salomon:'Technical outdoor design for movement beyond the city. Trail references, utility-led forms and performance silhouettes bring a different language to everyday style.',
Converse:'Creative culture, canvas heritage and individual expression. Familiar silhouettes continue to make space for personal interpretation and everyday wear.',
Vans:'Skate culture, utility and uncomplicated self-expression. Explore familiar skate shapes and modern everyday forms with a grounded point of view.',
HOKA:'Movement-led performance design and outdoor-minded versatility. A selection of road, trail and everyday silhouettes shaped by a focus on movement.'
};
export const categoryIntroductions:Record<string,string>={
Lifestyle:'Everyday silhouettes for the rhythm of the day. Find versatile shapes that work with denim, relaxed tailoring and the pieces already in your wardrobe.',
Running:'Performance-minded forms and movement-led design. Explore running silhouettes with technical character, from everyday training references to race-inspired profiles.',
Basketball:'Court heritage, bold profiles and cultural icons. Discover silhouettes shaped by the game and reinterpreted for everyday expression.',
Classics:'Familiar shapes with a permanent place in the rotation. Explore timeless profiles that continue to make sense across generations and personal styles.',
Outdoor:'Technical references for routes beyond the expected. Discover trail-inspired forms and utility-minded silhouettes for movement across different settings.',
Skate:'Skate-rooted design, utility and individual expression. Explore grounded silhouettes shaped by skate culture and everyday wear.'
};
export const collectionStories:Record<string,string>={
daily:'A considered edit of versatile shapes, easy proportions and everyday colour stories. Build a rotation that works from the first plan of the day to the last unexpected stop.',
court:'A sharper edit built around basketball influence: heritage forms, court references and silhouettes that moved from the hardwood into everyday culture.',
grid:'Technical references, trail-inspired details and forms that bring utility into the everyday wardrobe. A rotation for movement beyond the expected.',
classic:'Familiar shapes, enduring references and the pairs that continue to find a place in new rotations. The classics remain open to personal interpretation.'
};
