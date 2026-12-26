// český název | originál (prázdné = stejný) | rok | žánr | režie | připomínka | cz | hrají (u animovaných hlasy originálu)
const RAW=`Vykoupení z věznice Shawshank|The Shawshank Redemption|1994|d|Frank Darabont|Bankéř odsouzený na doživotí||Tim Robbins, Morgan Freeman, Bob Gunton
Forrest Gump||1994|d|Robert Zemeckis|Běž, Forreste, běž||Tom Hanks, Robin Wright, Gary Sinise
Zelená míle|The Green Mile|1999|d|Frank Darabont|Dozorci a vězeň se zvláštním darem||Tom Hanks, Michael Clarke Duncan, David Morse
Kmotr|The Godfather|1972|k|Francis Ford Coppola|Rodina Corleonů||Marlon Brando, Al Pacino, James Caan
Kmotr II|The Godfather Part II|1974|k|Francis Ford Coppola|Mladý Vito a Michael v čele rodiny||Al Pacino, Robert De Niro, Robert Duvall
Pulp Fiction: Historky z podsvětí|Pulp Fiction|1994|k|Quentin Tarantino|Dva zabijáci, kufřík a tanec||John Travolta, Samuel L. Jackson, Uma Thurman
Gauneři|Reservoir Dogs|1992|k|Quentin Tarantino|Loupež, která se nepovedla||Harvey Keitel, Tim Roth, Michael Madsen
Kill Bill|Kill Bill: Vol. 1|2003|a|Quentin Tarantino|Nevěsta, katana a seznam jmen||Uma Thurman, Lucy Liu, Vivica A. Fox
Hanebný pancharti|Inglourious Basterds|2009|h|Quentin Tarantino|Lovci nacistů v okupované Francii||Brad Pitt, Christoph Waltz, Mélanie Laurent
Nespoutaný Django|Django Unchained|2012|h|Quentin Tarantino|Osvobozený otrok a lovec lidí||Jamie Foxx, Christoph Waltz, Leonardo DiCaprio
Osm hrozných|The Hateful Eight|2015|k|Quentin Tarantino|Sněhová bouře a osm podezřelých||Samuel L. Jackson, Kurt Russell, Jennifer Jason Leigh
Tenkrát v Hollywoodu|Once Upon a Time… in Hollywood|2019|d|Quentin Tarantino|Herec a jeho kaskadér v roce 1969||Leonardo DiCaprio, Brad Pitt, Margot Robbie
Temný rytíř|The Dark Knight|2008|a|Christopher Nolan|Batman proti Jokerovi||Christian Bale, Heath Ledger, Aaron Eckhart
Batman začíná|Batman Begins|2005|a|Christopher Nolan|Bruce Wayne se vrací do Gothamu||Christian Bale, Michael Caine, Liam Neeson
Temný rytíř povstal|The Dark Knight Rises|2012|a|Christopher Nolan|Batman proti Baneovi||Christian Bale, Tom Hardy, Anne Hathaway
Počátek|Inception|2010|s|Christopher Nolan|Zloději, kteří kradou ze snů||Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page
Interstellar||2014|s|Christopher Nolan|Skrz červí díru za novým domovem||Matthew McConaughey, Anne Hathaway, Jessica Chastain
Dokonalý trik|The Prestige|2006|d|Christopher Nolan|Dva soupeřící kouzelníci||Hugh Jackman, Christian Bale, Scarlett Johansson
Memento||2000|k|Christopher Nolan|Muž bez krátkodobé paměti pátrá pozpátku||Guy Pearce, Carrie-Anne Moss, Joe Pantoliano
Dunkerk|Dunkirk|2017|h|Christopher Nolan|Evakuace vojáků z pláže||Fionn Whitehead, Tom Hardy, Mark Rylance
Tenet||2020|s|Christopher Nolan|Špionáž, ve které čas běží pozpátku||John David Washington, Robert Pattinson, Elizabeth Debicki
Oppenheimer||2023|h|Christopher Nolan|Fyzik a první atomová bomba||Cillian Murphy, Emily Blunt, Robert Downey Jr.
Matrix|The Matrix|1999|s|Lana a Lilly Wachowski|Červená, nebo modrá pilulka||Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss
Klub rváčů|Fight Club|1999|d|David Fincher|O klubu se nemluví||Brad Pitt, Edward Norton, Helena Bonham Carter
Sedm|Se7en|1995|k|David Fincher|Vražda za každý smrtelný hřích||Brad Pitt, Morgan Freeman, Gwyneth Paltrow
Zmizelá|Gone Girl|2014|k|David Fincher|Manželka zmizí v den výročí||Ben Affleck, Rosamund Pike, Neil Patrick Harris
Sociální síť|The Social Network|2010|d|David Fincher|Jak vznikl Facebook||Jesse Eisenberg, Andrew Garfield, Justin Timberlake
Zodiac||2007|k|David Fincher|Vrah, který posílá šifry||Jake Gyllenhaal, Robert Downey Jr., Mark Ruffalo
Mlčení jehňátek|The Silence of the Lambs|1991|k|Jonathan Demme|Clarice a Hannibal Lecter||Jodie Foster, Anthony Hopkins, Scott Glenn
Obvyklí podezřelí|The Usual Suspects|1995|k|Bryan Singer|Kdo je Keyser Söze?||Kevin Spacey, Gabriel Byrne, Chazz Palminteri
Mafiáni|Goodfellas|1990|k|Martin Scorsese|Vzestup a pád Henryho Hilla||Ray Liotta, Robert De Niro, Joe Pesci
Casino||1995|k|Martin Scorsese|Las Vegas v rukou mafie||Robert De Niro, Sharon Stone, Joe Pesci
Taxikář|Taxi Driver|1976|d|Martin Scorsese|Noční New York Travise Bickla||Robert De Niro, Jodie Foster, Harvey Keitel
Skrytá identita|The Departed|2006|k|Martin Scorsese|Krtek u policie, krtek u mafie||Leonardo DiCaprio, Matt Damon, Jack Nicholson
Prokletý ostrov|Shutter Island|2010|k|Martin Scorsese|Pátrání v ústavu na ostrově||Leonardo DiCaprio, Mark Ruffalo, Ben Kingsley
Vlk z Wall Street|The Wolf of Wall Street|2013|c|Martin Scorsese|Makléř, peníze a večírky||Leonardo DiCaprio, Jonah Hill, Margot Robbie
Zjizvená tvář|Scarface|1983|k|Brian De Palma|Tony Montana v Miami||Al Pacino, Michelle Pfeiffer, Steven Bauer
Nelítostný souboj|Heat|1995|k|Michael Mann|Al Pacino proti Robertu De Nirovi||Al Pacino, Robert De Niro, Val Kilmer
Leon|Léon|1994|k|Luc Besson|Nájemný vrah a dívka Mathilda||Jean Reno, Natalie Portman, Gary Oldman
Pátý element|The Fifth Element|1997|s|Luc Besson|Taxikář z budoucnosti a Leeloo||Bruce Willis, Milla Jovovich, Gary Oldman
Podfu(c)k|Snatch|2000|c|Guy Ritchie|Diamant, box a kočovníci||Jason Statham, Brad Pitt, Benicio del Toro
Sbal prachy a vypadni|Lock, Stock and Two Smoking Barrels|1998|c|Guy Ritchie|Prohraná partie karet a dluh||Jason Flemyng, Nick Moran, Jason Statham
Gentlemani|The Gentlemen|2019|k|Guy Ritchie|Konopný král Londýna chce skončit||Matthew McConaughey, Charlie Hunnam, Hugh Grant
Sherlock Holmes||2009|k|Guy Ritchie|Robert Downey Jr. jako detektiv||Robert Downey Jr., Jude Law, Rachel McAdams
Schindlerův seznam|Schindler's List|1993|h|Steven Spielberg|Továrník, který zachraňoval životy||Liam Neeson, Ben Kingsley, Ralph Fiennes
Zachraňte vojína Ryana|Saving Private Ryan|1998|h|Steven Spielberg|Vylodění a hledání jednoho vojáka||Tom Hanks, Matt Damon, Tom Sizemore
Jurský park|Jurassic Park|1993|s|Steven Spielberg|Zábavní park s dinosaury||Sam Neill, Laura Dern, Jeff Goldblum
Čelisti|Jaws|1975|o|Steven Spielberg|Žralok u letoviska||Roy Scheider, Robert Shaw, Richard Dreyfuss
E.T. – Mimozemšťan|E.T. the Extra-Terrestrial|1982|s|Steven Spielberg|Chlapec a kamarád z vesmíru||Henry Thomas, Drew Barrymore, Dee Wallace
Chyť mě, když to dokážeš|Catch Me If You Can|2002|k|Steven Spielberg|Mladý podvodník utíká FBI||Leonardo DiCaprio, Tom Hanks, Christopher Walken
Indiana Jones a Dobyvatelé ztracené archy|Raiders of the Lost Ark|1981|a|Steven Spielberg|Archeolog s bičem||Harrison Ford, Karen Allen, Paul Freeman
Indiana Jones a poslední křížová výprava|Indiana Jones and the Last Crusade|1989|a|Steven Spielberg|Indy, jeho otec a svatý grál||Harrison Ford, Sean Connery, Alison Doody
Minority Report||2002|s|Steven Spielberg|Zločiny odhalené dřív, než se stanou||Tom Cruise, Colin Farrell, Samantha Morton
Titanic||1997|d|James Cameron|Jack, Rose a ledovec||Leonardo DiCaprio, Kate Winslet, Billy Zane
Avatar||2009|s|James Cameron|Modří obyvatelé Pandory||Sam Worthington, Zoe Saldaña, Sigourney Weaver
Avatar: The Way of Water||2022|s|James Cameron|Návrat na Pandoru, tentokrát k moři||Sam Worthington, Zoe Saldaña, Kate Winslet
Terminátor|The Terminator|1984|s|James Cameron|Stroj z budoucnosti loví Sarah Connorovou||Arnold Schwarzenegger, Linda Hamilton, Michael Biehn
Terminátor 2: Den zúčtování|Terminator 2: Judgment Day|1991|s|James Cameron|T-800 proti T-1000||Arnold Schwarzenegger, Linda Hamilton, Edward Furlong
Vetřelci|Aliens|1986|s|James Cameron|Ripleyová se vrací s mariňáky||Sigourney Weaver, Michael Biehn, Carrie Henn
Vetřelec|Alien|1979|o|Ridley Scott|Posádka Nostroma není sama||Sigourney Weaver, Tom Skerritt, John Hurt
Gladiátor|Gladiator|2000|h|Ridley Scott|Generál Maximus v aréně||Russell Crowe, Joaquin Phoenix, Connie Nielsen
Gladiátor II|Gladiator II|2024|h|Ridley Scott|Návrat do římského Kolosea||Paul Mescal, Pedro Pascal, Denzel Washington
Marťan|The Martian|2015|s|Ridley Scott|Sám na Marsu s bramborami||Matt Damon, Jessica Chastain, Jeff Daniels
Černý jestřáb sestřelen|Black Hawk Down|2001|h|Ridley Scott|Nevydařená akce v Mogadišu||Josh Hartnett, Ewan McGregor, Eric Bana
Království nebeské|Kingdom of Heaven|2005|h|Ridley Scott|Kovář brání Jeruzalém||Orlando Bloom, Eva Green, Liam Neeson
Blade Runner||1982|s|Ridley Scott|Lovec androidů v deštivém Los Angeles||Harrison Ford, Rutger Hauer, Sean Young
Blade Runner 2049||2017|s|Denis Villeneuve|Replikant K a staré tajemství||Ryan Gosling, Harrison Ford, Ana de Armas
Duna|Dune|2021|s|Denis Villeneuve|Paul Atreides na pouštním Arrakisu||Timothée Chalamet, Rebecca Ferguson, Oscar Isaac
Duna: Část druhá|Dune: Part Two|2024|s|Denis Villeneuve|Paul mezi Fremeny||Timothée Chalamet, Zendaya, Austin Butler
Příchozí|Arrival|2016|s|Denis Villeneuve|Lingvistka a řeč mimozemšťanů||Amy Adams, Jeremy Renner, Forest Whitaker
Sicario: Nájemný vrah|Sicario|2015|k|Denis Villeneuve|Agentka FBI ve válce s kartely||Emily Blunt, Benicio del Toro, Josh Brolin
Zmizení|Prisoners|2013|k|Denis Villeneuve|Otec hledá unesenou dceru||Hugh Jackman, Jake Gyllenhaal, Paul Dano
Pán prstenů: Společenstvo Prstenu|The Lord of the Rings: The Fellowship of the Ring|2001|f|Peter Jackson|Frodo vyráží z Kraje||Elijah Wood, Ian McKellen, Viggo Mortensen
Pán prstenů: Dvě věže|The Lord of the Rings: The Two Towers|2002|f|Peter Jackson|Bitva o Helmův žleb||Elijah Wood, Viggo Mortensen, Bernard Hill
Pán prstenů: Návrat krále|The Lord of the Rings: The Return of the King|2003|f|Peter Jackson|Poslední cesta k Hoře osudu||Elijah Wood, Sean Astin, Viggo Mortensen
Hobit: Neočekávaná cesta|The Hobbit: An Unexpected Journey|2012|f|Peter Jackson|Bilbo a třináct trpaslíků||Martin Freeman, Ian McKellen, Richard Armitage
Harry Potter a Kámen mudrců|Harry Potter and the Philosopher's Stone|2001|f|Chris Columbus|První rok v Bradavicích||Daniel Radcliffe, Emma Watson, Rupert Grint
Harry Potter a vězeň z Azkabanu|Harry Potter and the Prisoner of Azkaban|2004|f|Alfonso Cuarón|Sirius Black uprchl||Daniel Radcliffe, Emma Watson, Gary Oldman
Harry Potter a Ohnivý pohár|Harry Potter and the Goblet of Fire|2005|f|Mike Newell|Turnaj tří kouzelnických škol||Daniel Radcliffe, Robert Pattinson, Ralph Fiennes
Harry Potter a Relikvie smrti – část 2|Harry Potter and the Deathly Hallows: Part 2|2011|f|David Yates|Bitva o Bradavice||Daniel Radcliffe, Alan Rickman, Ralph Fiennes
Piráti z Karibiku: Prokletí Černé perly|Pirates of the Caribbean: The Curse of the Black Pearl|2003|f|Gore Verbinski|Kapitán Jack Sparrow||Johnny Depp, Orlando Bloom, Keira Knightley
Letopisy Narnie: Lev, čarodějnice a skříň|The Chronicles of Narnia: The Lion, the Witch and the Wardrobe|2005|f|Andrew Adamson|Skříní do zasněžené země||Georgie Henley, Tilda Swinton, James McAvoy
Faunův labyrint|El laberinto del fauno|2006|f|Guillermo del Toro|Dívka a faun ve Španělsku 1944||Ivana Baquero, Sergi López, Doug Jones
Star Wars: Epizoda IV – Nová naděje|Star Wars: Episode IV – A New Hope|1977|s|George Lucas|Luke, Leia, Han a Hvězda smrti||Mark Hamill, Harrison Ford, Carrie Fisher
Star Wars: Epizoda V – Impérium vrací úder|Star Wars: Episode V – The Empire Strikes Back|1980|s|Irvin Kershner|Sněžný Hoth a výcvik u Yody||Mark Hamill, Harrison Ford, Carrie Fisher
Star Wars: Epizoda VI – Návrat Jediho|Star Wars: Episode VI – Return of the Jedi|1983|s|Richard Marquand|Ewokové a druhá Hvězda smrti||Mark Hamill, Harrison Ford, Carrie Fisher
Star Wars: Epizoda I – Skrytá hrozba|Star Wars: Episode I – The Phantom Menace|1999|s|George Lucas|Malý Anakin a Darth Maul||Liam Neeson, Ewan McGregor, Natalie Portman
Star Wars: Epizoda III – Pomsta Sithů|Star Wars: Episode III – Revenge of the Sith|2005|s|George Lucas|Anakinův pád||Hayden Christensen, Ewan McGregor, Natalie Portman
Star Wars: Síla se probouzí|Star Wars: Episode VII – The Force Awakens|2015|s|J. J. Abrams|Rey, Finn a Kylo Ren||Daisy Ridley, John Boyega, Adam Driver
Rogue One: Star Wars Story|Rogue One: A Star Wars Story|2016|s|Gareth Edwards|Krádež plánů Hvězdy smrti||Felicity Jones, Diego Luna, Donnie Yen
Návrat do budoucnosti|Back to the Future|1985|s|Robert Zemeckis|DeLorean do roku 1955||Michael J. Fox, Christopher Lloyd, Lea Thompson
Návrat do budoucnosti II|Back to the Future Part II|1989|s|Robert Zemeckis|Létající skateboard v roce 2015||Michael J. Fox, Christopher Lloyd, Thomas F. Wilson
Trosečník|Cast Away|2000|d|Robert Zemeckis|Tom Hanks a míč Wilson||Tom Hanks, Helen Hunt
2001: Vesmírná odysea|2001: A Space Odyssey|1968|s|Stanley Kubrick|Monolit a počítač HAL||Keir Dullea, Gary Lockwood
Osvícení|The Shining|1980|o|Stanley Kubrick|Zima v prázdném hotelu Overlook||Jack Nicholson, Shelley Duvall, Danny Lloyd
Mechanický pomeranč|A Clockwork Orange|1971|d|Stanley Kubrick|Alex a jeho parta||Malcolm McDowell, Patrick Magee
Olověná vesta|Full Metal Jacket|1987|h|Stanley Kubrick|Výcvik mariňáků a Vietnam||Matthew Modine, R. Lee Ermey, Vincent D'Onofrio
Apokalypsa|Apocalypse Now|1979|h|Francis Ford Coppola|Po řece za plukovníkem Kurtzem||Martin Sheen, Marlon Brando, Robert Duvall
Četa|Platoon|1986|h|Oliver Stone|Nováček ve Vietnamu||Charlie Sheen, Willem Dafoe, Tom Berenger
Hacksaw Ridge: Zrození hrdiny|Hacksaw Ridge|2016|h|Mel Gibson|Zdravotník, který odmítl zbraň||Andrew Garfield, Teresa Palmer, Vince Vaughn
Statečné srdce|Braveheart|1995|h|Mel Gibson|William Wallace a svoboda Skotska||Mel Gibson, Sophie Marceau, Patrick McGoohan
1917||2019|h|Sam Mendes|Dva vojáci se zprávou přes frontu||George MacKay, Dean-Charles Chapman
Na západní frontě klid|Im Westen nichts Neues|2022|h|Edward Berger|Německý mladík v zákopech||Felix Kammerer, Albrecht Schuch, Daniel Brühl
Pianista|The Pianist|2002|h|Roman Polanski|Hudebník ve varšavském ghettu||Adrien Brody, Thomas Kretschmann
Ponorka|Das Boot|1981|h|Wolfgang Petersen|Život na palubě U-96||Jürgen Prochnow, Herbert Grönemeyer, Klaus Wennemann
Troja|Troy|2004|h|Wolfgang Petersen|Achilles, Hektor a dřevěný kůň||Brad Pitt, Eric Bana, Orlando Bloom
300: Bitva u Thermopyl|300|2006|h|Zack Snyder|Král Leonidas a Sparťané||Gerard Butler, Lena Headey, Rodrigo Santoro
Poslední samuraj|The Last Samurai|2003|h|Edward Zwick|Americký kapitán v Japonsku||Tom Cruise, Ken Watanabe
Tenkrát na Západě|C'era una volta il West|1968|h|Sergio Leone|Muž s harmonikou||Charles Bronson, Henry Fonda, Claudia Cardinale
Hodný, zlý a ošklivý|Il buono, il brutto, il cattivo|1966|h|Sergio Leone|Tři muži a zakopané zlato||Clint Eastwood, Lee Van Cleef, Eli Wallach
Smrtonosná past|Die Hard|1988|a|John McTiernan|John McClane v mrakodrapu o Vánocích||Bruce Willis, Alan Rickman, Bonnie Bedelia
Predátor|Predator|1987|a|John McTiernan|Komando v džungli není na vrcholu||Arnold Schwarzenegger, Carl Weathers, Kevin Peter Hall
Rambo: První krev|First Blood|1982|a|Ted Kotcheff|Veterán proti šerifovi||Sylvester Stallone, Brian Dennehy, Richard Crenna
Rocky||1976|d|John G. Avildsen|Boxer z Filadelfie dostane šanci||Sylvester Stallone, Talia Shire, Carl Weathers
Rychle a zběsile|The Fast and the Furious|2001|a|Rob Cohen|Dom, Brian a nelegální závody||Vin Diesel, Paul Walker, Michelle Rodriguez
Rychle a zběsile 7|Furious 7|2015|a|James Wan|Auta s padáky a rozloučení||Vin Diesel, Paul Walker, Jason Statham
John Wick||2014|a|Chad Stahelski|Neměli mu sahat na psa||Keanu Reeves, Michael Nyqvist, Willem Dafoe
John Wick: Kapitola 4|John Wick: Chapter 4|2023|a|Chad Stahelski|Schody v Paříži||Keanu Reeves, Donnie Yen, Bill Skarsgård
Šílený Max: Zběsilá cesta|Mad Max: Fury Road|2015|a|George Miller|Jedna dlouhá honička pouští||Tom Hardy, Charlize Theron, Nicholas Hoult
Agent bez minulosti|The Bourne Identity|2002|a|Doug Liman|Jason Bourne neví, kdo je||Matt Damon, Franka Potente, Chris Cooper
Na hraně zítřka|Edge of Tomorrow|2014|s|Doug Liman|Voják prožívá stejný den dokola||Tom Cruise, Emily Blunt, Bill Paxton
Casino Royale||2006|a|Martin Campbell|Craigova první bondovka||Daniel Craig, Eva Green, Mads Mikkelsen
Skyfall||2012|a|Sam Mendes|Bond, M a Silva||Daniel Craig, Judi Dench, Javier Bardem
Mission: Impossible||1996|a|Brian De Palma|Tom Cruise visí na laně||Tom Cruise, Jon Voight, Ving Rhames
Mission: Impossible – Fallout||2018|a|Christopher McQuarrie|Skok z letadla a honička vrtulníků||Tom Cruise, Henry Cavill, Rebecca Ferguson
Top Gun||1986|a|Tony Scott|Maverick, Goose a Iceman||Tom Cruise, Kelly McGillis, Val Kilmer
Top Gun: Maverick||2022|a|Joseph Kosinski|Maverick trénuje novou generaci||Tom Cruise, Miles Teller, Jennifer Connelly
F1||2025|a|Joseph Kosinski|Brad Pitt se vrací do formule||Brad Pitt, Damson Idris, Kerry Condon
96 hodin|Taken|2008|a|Pierre Morel|Otec se zvláštní sadou dovedností||Liam Neeson, Maggie Grace, Famke Janssen
Transformers||2007|a|Michael Bay|Autoboti proti Deceptikonům||Shia LaBeouf, Megan Fox, Josh Duhamel
Kingsman: Tajná služba|Kingsman: The Secret Service|2014|a|Matthew Vaughn|Špion v obleku na míru||Colin Firth, Taron Egerton, Samuel L. Jackson
Iron Man||2008|a|Jon Favreau|Tony Stark postaví brnění||Robert Downey Jr., Gwyneth Paltrow, Jeff Bridges
Avengers|The Avengers|2012|a|Joss Whedon|Superhrdinové poprvé spolu||Robert Downey Jr., Chris Evans, Scarlett Johansson
Avengers: Infinity War||2018|a|Anthony a Joe Russo|Thanos sbírá kameny||Robert Downey Jr., Chris Hemsworth, Josh Brolin
Avengers: Endgame||2019|a|Anthony a Joe Russo|Zvrátit Thanosovo lusknutí||Robert Downey Jr., Chris Evans, Josh Brolin
Strážci Galaxie|Guardians of the Galaxy|2014|s|James Gunn|Star-Lord, Groot a kazeta s hity||Chris Pratt, Zoe Saldaña, Dave Bautista
Superman||2025|a|James Gunn|David Corenswet jako Clark Kent||David Corenswet, Rachel Brosnahan, Nicholas Hoult
Deadpool||2016|a|Tim Miller|Ukecaný antihrdina v červeném||Ryan Reynolds, Morena Baccarin, Ed Skrein
Deadpool & Wolverine||2024|a|Shawn Levy|Dva hrdinové, co se nesnesou||Ryan Reynolds, Hugh Jackman, Emma Corrin
Logan: Wolverine|Logan|2017|a|James Mangold|Stárnoucí Wolverine na útěku||Hugh Jackman, Patrick Stewart, Dafne Keen
Spider-Man||2002|a|Sam Raimi|Tobey Maguire a Zelený goblin||Tobey Maguire, Willem Dafoe, Kirsten Dunst
Spider-Man: Bez domova|Spider-Man: No Way Home|2021|a|Jon Watts|Kouzlo otevře jiné vesmíry||Tom Holland, Zendaya, Benedict Cumberbatch
Joker||2019|d|Todd Phillips|Joaquin Phoenix jako Arthur Fleck||Joaquin Phoenix, Robert De Niro, Zazie Beetz
Batman|The Batman|2022|k|Matt Reeves|Robert Pattinson proti Hádankářovi||Robert Pattinson, Zoë Kravitz, Paul Dano
Pařba ve Vegas|The Hangover|2009|c|Todd Phillips|Ztracený ženich a tygr v koupelně||Bradley Cooper, Ed Helms, Zach Galifianakis
Blbý a blbější|Dumb and Dumber|1994|c|Peter Farrelly|Harry a Lloyd s kufříkem přes Ameriku||Jim Carrey, Jeff Daniels, Lauren Holly
Maska|The Mask|1994|c|Chuck Russell|Jim Carrey se zeleným obličejem||Jim Carrey, Cameron Diaz, Peter Riegert
Truman Show|The Truman Show|1998|d|Peter Weir|Celý jeho život je televizní pořad||Jim Carrey, Laura Linney, Ed Harris
Na Hromnice o den více|Groundhog Day|1993|c|Harold Ramis|Stejný den pořád dokola||Bill Murray, Andie MacDowell, Chris Elliott
Sám doma|Home Alone|1990|c|Chris Columbus|Kevin proti dvěma zlodějům||Macaulay Culkin, Joe Pesci, Daniel Stern
Prci, prci, prcičky|American Pie|1999|c|Paul Weitz|Čtyři kamarádi a maturitní ples||Jason Biggs, Seann William Scott, Alyson Hannigan
Superbad||2007|c|Greg Mottola|Dva kamarádi shánějí alkohol na párty||Jonah Hill, Michael Cera, Emma Stone
Nedotknutelní|Intouchables|2011|c|Olivier Nakache, Éric Toledano|Ochrnutý boháč a jeho ošetřovatel||François Cluzet, Omar Sy, Anne Le Ny
Big Lebowski|The Big Lebowski|1998|c|Joel a Ethan Coen|Dude, bowling a počuraný koberec||Jeff Bridges, John Goodman, Julianne Moore
Tahle země není pro starý|No Country for Old Men|2007|k|Joel a Ethan Coen|Kufr peněz a vrah s mincí||Tommy Lee Jones, Javier Bardem, Josh Brolin
Grandhotel Budapešť|The Grand Budapest Hotel|2014|c|Wes Anderson|Concierge, obraz a růžový hotel||Ralph Fiennes, Tony Revolori, Saoirse Ronan
Muži v černém|Men in Black|1997|s|Barry Sonnenfeld|Agenti K a J hlídají mimozemšťany||Will Smith, Tommy Lee Jones, Linda Fiorentino
Krotitelé duchů|Ghostbusters|1984|c|Ivan Reitman|Parta s protonovými batohy||Bill Murray, Dan Aykroyd, Sigourney Weaver
Barbie||2023|c|Greta Gerwig|Panenka ve skutečném světě||Margot Robbie, Ryan Gosling, America Ferrera
Na nože|Knives Out|2019|k|Rian Johnson|Detektiv Blanc a hádavá rodina||Daniel Craig, Ana de Armas, Chris Evans
V zajetí démonů|The Conjuring|2013|o|James Wan|Manželé Warrenovi a prokletý dům||Vera Farmiga, Patrick Wilson, Lili Taylor
Saw: Hra o přežití|Saw|2004|o|James Wan|Dva muži přikovaní v koupelně||Cary Elwes, Leigh Whannell, Danny Glover
To|It|2017|o|Andy Muschietti|Klaun Pennywise a Smolaři||Bill Skarsgård, Jaeden Martell, Finn Wolfhard
Tiché místo|A Quiet Place|2018|o|John Krasinski|Kdo udělá hluk, nepřežije||Emily Blunt, John Krasinski, Millicent Simmonds
Uteč|Get Out|2017|o|Jordan Peele|Návštěva u rodičů přítelkyně||Daniel Kaluuya, Allison Williams, Bradley Whitford
Vymítač ďábla|The Exorcist|1973|o|William Friedkin|Posedlá Regan a dva kněží||Linda Blair, Ellen Burstyn, Max von Sydow
Vřískot|Scream|1996|o|Wes Craven|Vrah v masce volá telefonem||Neve Campbell, Courteney Cox, David Arquette
Kruh|The Ring|2002|o|Gore Verbinski|Videokazeta a sedm dní||Naomi Watts, Martin Henderson, Brian Cox
Šestý smysl|The Sixth Sense|1999|o|M. Night Shyamalan|Chlapec, který vidí mrtvé||Bruce Willis, Haley Joel Osment, Toni Collette
Psycho||1960|o|Alfred Hitchcock|Batesův motel||Anthony Perkins, Janet Leigh, Vera Miles
28 dní poté|28 Days Later|2002|o|Danny Boyle|Muž se probudí v prázdném Londýně||Cillian Murphy, Naomie Harris, Brendan Gleeson
Milionář z chatrče|Slumdog Millionaire|2008|d|Danny Boyle|Kluk ze slumu v televizní soutěži||Dev Patel, Freida Pinto, Anil Kapoor
Trainspotting||1996|d|Danny Boyle|Parta z Edinburghu a heroin||Ewan McGregor, Robert Carlyle, Jonny Lee Miller
Parazit|Gisaengchung|2019|d|Bong Joon-ho|Chudá rodina se vetře do vily||Song Kang-ho, Choi Woo-shik, Park So-dam
Old Boy|Oldeuboi|2003|k|Park Chan-wook|Patnáct let zavřený bez důvodu||Choi Min-sik, Yoo Ji-tae, Kang Hye-jung
Whiplash||2014|d|Damien Chazelle|Bubeník a nemilosrdný učitel||Miles Teller, J. K. Simmons, Melissa Benoist
La La Land||2016|d|Damien Chazelle|Herečka a jazzový pianista||Ryan Gosling, Emma Stone, John Legend
Čistá duše|A Beautiful Mind|2001|d|Ron Howard|Matematik John Nash||Russell Crowe, Jennifer Connelly, Ed Harris
Rivalové|Rush|2013|d|Ron Howard|Hunt proti Laudovi||Chris Hemsworth, Daniel Brühl, Olivia Wilde
Dobrý Will Hunting|Good Will Hunting|1997|d|Gus Van Sant|Uklízeč s matematickým nadáním||Matt Damon, Robin Williams, Ben Affleck
Sázka na nejistotu|The Big Short|2015|d|Adam McKay|Ti, kdo předpověděli krizi 2008||Christian Bale, Steve Carell, Ryan Gosling
Le Mans '66|Ford v Ferrari|2019|d|James Mangold|Ford chce porazit Ferrari||Matt Damon, Christian Bale, Jon Bernthal
Revenant: Zmrtvýchvstání|The Revenant|2015|d|Alejandro G. Iñárritu|Lovec po útoku medvěda||Leonardo DiCaprio, Tom Hardy, Domhnall Gleeson
Bohemian Rhapsody||2018|d|Bryan Singer|Freddie Mercury a Queen||Rami Malek, Lucy Boynton, Gwilym Lee
Ex Machina||2014|s|Alex Garland|Programátor testuje umělou inteligenci||Domhnall Gleeson, Alicia Vikander, Oscar Isaac
Ona|Her|2013|s|Spike Jonze|Muž se zamiluje do operačního systému||Joaquin Phoenix, Scarlett Johansson (hlas), Amy Adams
District 9||2009|s|Neill Blomkamp|Mimozemšťané ve slumu v Johannesburgu||Sharlto Copley, Jason Cope, David James
Všechno, všude, najednou|Everything Everywhere All at Once|2022|s|Daniel Kwan, Daniel Scheinert|Majitelka prádelny a paralelní vesmíry||Michelle Yeoh, Ke Huy Quan, Stephanie Hsu
Spasitel|Project Hail Mary|2026|s|Phil Lord, Christopher Miller|Učitel se probudí sám na vesmírné lodi||Ryan Gosling, Sandra Hüller
Lví král|The Lion King|1994|n|Roger Allers, Rob Minkoff|Simba, Timon a Pumba||Matthew Broderick, Jeremy Irons, James Earl Jones
Příběh hraček|Toy Story|1995|n|John Lasseter|Woody a Buzz||Tom Hanks, Tim Allen
Shrek||2001|n|Andrew Adamson, Vicky Jenson|Zlobr, oslík a princezna||Mike Myers, Eddie Murphy, Cameron Diaz
Shrek 2||2004|n|Andrew Adamson, Kelly Asbury, Conrad Vernon|Do království Za sedmero horami||Mike Myers, Eddie Murphy, Antonio Banderas
Hledá se Nemo|Finding Nemo|2003|n|Andrew Stanton|Rybí táta hledá syna||Albert Brooks, Ellen DeGeneres, Alexander Gould
VALL-I|WALL·E|2008|n|Andrew Stanton|Robot uklízí opuštěnou Zemi||Ben Burtt, Elissa Knight, Jeff Garlin
Úžasňákovi|The Incredibles|2004|n|Brad Bird|Rodina superhrdinů v důchodu||Craig T. Nelson, Holly Hunter, Samuel L. Jackson
Ratatouille||2007|n|Brad Bird|Krysa kuchařem v Paříži||Patton Oswalt, Lou Romano, Peter O'Toole
Vzhůru do oblak|Up|2009|n|Pete Docter|Dům s balonky||Edward Asner, Jordan Nagai, Christopher Plummer
Doba ledová|Ice Age|2002|n|Chris Wedge|Mamut, lenochod, tygr a žalud||Ray Romano, John Leguizamo, Denis Leary
Jak vycvičit draka|How to Train Your Dragon|2010|n|Chris Sanders, Dean DeBlois|Škyťák a Bezzubka||Jay Baruchel, Gerard Butler, America Ferrera
Já, padouch|Despicable Me|2010|n|Pierre Coffin, Chris Renaud|Gru, tři holky a Mimoni||Steve Carell, Jason Segel, Russell Brand
Kung Fu Panda||2008|n|Mark Osborne, John Stevenson|Po se stane Dračím bojovníkem||Jack Black, Dustin Hoffman, Angelina Jolie
Coco||2017|n|Lee Unkrich|Miguel v zemi mrtvých||Anthony Gonzalez, Gael García Bernal, Benjamin Bratt
Ledové království|Frozen|2013|n|Chris Buck, Jennifer Lee|Elsa, Anna a Olaf||Kristen Bell, Idina Menzel, Josh Gad
Cesta do fantazie|Sen to Čihiro no kamikakuši|2001|n|Hajao Mijazaki|Dívka v lázních duchů||Rumi Hiiragi, Miju Irino, Mari Nacuki
Spider-Man: Paralelní světy|Spider-Man: Into the Spider-Verse|2018|n|Bob Persichetti, Peter Ramsey, Rodney Rothman|Miles Morales a další pavoučí lidé||Shameik Moore, Jake Johnson, Hailee Steinfeld
Pelíšky||1999|c|Jan Hřebejk|Dvě rodiny o Vánocích 1967|cz|Jiří Kodet, Miroslav Donutil, Simona Stašová
Pupendo||2003|c|Jan Hřebejk|Sochař na okraji v 80. letech|cz|Bolek Polívka, Eva Holubová, Jaroslav Dušek
Musíme si pomáhat||2000|h|Jan Hřebejk|Úkryt ve spíži za protektorátu|cz|Bolek Polívka, Anna Šišková, Jaroslav Dušek
Kolja||1996|d|Jan Svěrák|Violoncellista a ruský chlapec|cz|Zdeněk Svěrák, Andrej Chalimon, Libuše Šafránková
Obecná škola||1991|d|Jan Svěrák|Učitel Igor Hnízdo a zlobivá třída|cz|Jan Tříska, Zdeněk Svěrák, Libuše Šafránková
Vratné lahve||2007|c|Jan Svěrák|Učitel ve výkupu lahví|cz|Zdeněk Svěrák, Daniela Kolářová, Tatiana Vilhelmová
Tmavomodrý svět||2001|h|Jan Svěrák|Čeští piloti v RAF|cz|Ondřej Vetchý, Kryštof Hádek, Tara Fitzgerald
Samotáři||2000|c|David Ondříček|Propletené vztahy sedmi lidí v Praze|cz|Jiří Macháček, Ivan Trojan, Jitka Schneiderová
Zátopek||2021|d|David Ondříček|Příběh běžeckého šampiona|cz|Václav Neužil, Martha Issová, James Frecheville
Román pro ženy||2005|c|Filip Renč|Dopisy v časopise pro Lauru|cz|Zuzana Kanócz, Marek Vašut, Simona Stašová
Snowboarďáci||2004|c|Karel Janák|Dva kluci na horách|cz|Vojtěch Kotek, Jiří Mádl, Lucie Vondráčková
Účastníci zájezdu||2006|c|Jiří Vejdělek|Autobusem k moři|cz|Anna Polívková, Eva Holubová, Bohumil Klepl
Vesničko má středisková||1985|c|Jiří Menzel|Závozník Otík a řidič Pávek|cz|János Bán, Marián Labuda, Rudolf Hrušínský
Ostře sledované vlaky||1966|h|Jiří Menzel|Mladý eleván na nádraží za války|cz|Václav Neckář, Josef Somr, Jitka Bendová
Slavnosti sněženek||1983|c|Jiří Menzel|Spor dvou spolků o kance|cz|Rudolf Hrušínský, Jaromír Hanzlík, Josef Somr
Obsluhoval jsem anglického krále||2006|c|Jiří Menzel|Malý číšník s velkými sny|cz|Ivan Barnev, Oldřich Kaiser, Julia Jentsch
Marečku, podejte mi pero!||1976|c|Oldřich Lipský|Tatínek ve večerní škole|cz|Jiří Sovák, Iva Janžurová, František Kovářík
Limonádový Joe aneb Koňská opera||1964|c|Oldřich Lipský|Pistolník, který pije Kolaloku|cz|Karel Fiala, Olga Schoberová, Květa Fialová
Adéla ještě nevečeřela||1977|c|Oldřich Lipský|Detektiv Nick Carter v Praze|cz|Michal Dočolomanský, Rudolf Hrušínský, Miloš Kopecký
Jáchyme, hoď ho do stroje!||1974|c|Oldřich Lipský|František Koudelka a jeho kondiciogram|cz|Luděk Sobota, Marta Vančurová, Věra Ferbasová
Pane, vy jste vdova!||1970|c|Václav Vorlíček|Král, atentát a vyměněné mozky|cz|Iva Janžurová, Jiří Sovák, Eduard Cupák
Kdo chce zabít Jessii?||1966|c|Václav Vorlíček|Komiksové postavy ožijí|cz|Dana Medřická, Jiří Sovák, Olga Schoberová
Tři oříšky pro Popelku||1973|f|Václav Vorlíček|Libuše Šafránková a kouzelné oříšky|cz|Libuše Šafránková, Pavel Trávníček, Rolf Hoppe
S čerty nejsou žerty||1984|f|Hynek Bočan|Mlynářův syn Petr a peklo|cz|Vladimír Dlouhý, Ondřej Vetchý, Josef Kemr
Pyšná princezna||1952|f|Bořivoj Zeman|Krasomila a zahradník Miroslav|cz|Alena Vránová, Vladimír Ráž, Stanislav Neumann
Spalovač mrtvol||1968|o|Juraj Herz|Pan Kopfrkingl a jeho krematorium|cz|Rudolf Hrušínský, Vlasta Chramostová
Amadeus||1984|d|Miloš Forman|Mozart očima Salieriho||F. Murray Abraham, Tom Hulce, Elizabeth Berridge
Přelet nad kukaččím hnízdem|One Flew Over the Cuckoo's Nest|1975|d|Miloš Forman|McMurphy proti sestře Ratchedové||Jack Nicholson, Louise Fletcher, Danny DeVito
Hoří, má panenko||1967|c|Miloš Forman|Hasičský bál, kde se krade tombola|cz|Jan Vostrčil, Josef Šebánek
Želary||2003|h|Ondřej Trojan|Zdravotní sestra se skrývá v horách|cz|Anna Geislerová, György Cserhalmi, Jaroslava Adamová
Anthropoid||2016|h|Sean Ellis|Atentát na Heydricha||Cillian Murphy, Jamie Dornan, Anna Geislerová
Masaryk||2016|h|Julius Ševčík|Diplomat Jan Masaryk před Mnichovem|cz|Karel Roden, Hanns Zischler, Oldřich Kaiser
Vlny||2024|h|Jiří Mádl|Redakce rozhlasu v srpnu 1968|cz|Vojtěch Vodochodský, Táňa Pauhofová, Stanislav Majer
Bratři||2023|h|Tomáš Mašín|Skupina bratří Mašínů na útěku|cz|Oskar Hes, Jan Nedbal, Karel Heřmánek`;
