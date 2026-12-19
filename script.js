
const story = {

    start: {
        character: "Alex",
        image: "alex-surprised.png",
        expression: "brightness(1.1) contrast(1.15)",
        text: "I found a mysterious letter. Should we visit the old library?",
        background: "library.jpg",
        choices: [
            {
                text: "Visit the library",
                next: "library"
            },
            {
                text: "Ignore the letter",
                next: "home"
            },
            {
                text: "Ask Maya for advice",
                next: "mayaAdvice"
            }
        ]
    },

    library: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "We have arrived at the old library!",
    background: "library.jpg",
    choices: [
        {
            text: "Search the old books",
            next: "oldBooks"
        },
        {
            text: "Look for the mysterious letter",
            next: "discoverLetter"
        },
        {
            text: "Ask the librarian for help",
            next: "librarian"
        }
    ]
},

    home: {
        character: "Alex",
        image: "alex-happy.png",
        expression: "brightness(0.9) saturate(0.7)",
        text: "We decided to stay home.",
        background: "home.jpg",
        choices: []
    },

        mayaAdvice: {
        character: "Maya",
        image: "maya-happy.png",
        text: "I think we should investigate the letter!",
        background: "library.jpg",
        choices: []
    },

    oldBooks: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Look at these old books! One of them might contain a clue.",
    background: "library.jpg",
    choices: [
        {
            text: "Open the oldest book",
            next: "oldBookClue"
        },
        {
            text: "Check the bookshelf",
            next: "bookshelf"
        }
    ]
},
discoverLetter: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Maya, look! Something is hidden between those books.",
    background: "library-corner.jpg",
    choices: [
        {
            text: "Let Maya investigate",
            next: "letter"
        }
    ]
},
    letter: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "There it is! The mysterious letter is hidden between these books.",
    background: "library.jpg",
    choices: [
        {
            text: "Read the letter",
            next: "readLetter"
        },
        {
            text: "Examine the seal",
            next: "noticeSeal"
        }
    ]
},

    librarian: {
    character: "Alex",
    image: "alex-worried.png",
    text: "Excuse me, can you help us find something about this letter?",
    background: "library.jpg",
    choices: [
        {
            text: "Show the librarian the letter",
            next: "showLetter"
        },
        {
            text: "Describe the mysterious symbol",
            next: "describeSymbol"
        }
    ]
},
oldBookClue: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "This book mentions a secret room beneath the library!",
    background: "secret-room.jpg",
    choices: [
    {
        text: "Look for the secret room",
        next: "secretRoom"
    }
]
},
secretRoom: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Look! There's a hidden passage behind this bookshelf. It must lead to the secret room!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Enter the secret room",
            next: "secretRoomInside"
        }
    ]
},
secretRoomInside: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "Alex, look at this! There's a symbol on the wall. It's exactly like the one on the letter!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the wall symbol",
            next: "wallSymbol"
        }
    ]
},
wallSymbol: {
    character: "Alex",
    image: "alex-worried.png",
    text: "This can't be a coincidence. The letter, the seal, and this wall all have the same symbol.",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Search the wall for something hidden",
            next: "hiddenWall"
        },
        {
            text: "Ask Maya about the symbol",
            next: "mayaThinks"
        }
    ]
},
hiddenWall: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "There's a small compartment here! Something is hidden inside.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Open the compartment",
            next: "hiddenNote"
        }
    ]
},
hiddenNote: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "It's an old photograph! On the back, someone has written: 'The truth is buried in the past.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Show the photograph to Maya",
            next: "showPhoto"
        }
    ]
},
showPhoto: {
    character: "Maya",
    image: "maya-worried.png",
    text: "Wait... I recognize the person in this photograph. I've seen him in an old family picture!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya who he is",
            next: "photoIdentity"
        }
    ]
},
photoIdentity: {
    character: "Maya",
    image: "maya-worried.png",
    text: "His name was Professor Arvind Sen. He disappeared many years ago. My grandfather used to speak about him.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask about Maya's grandfather",
            next: "grandfatherStory"
        },
        {
            text: "Search for more clues",
            next: "moreClues"
        }
    ]
},
grandfatherStory: {
    character: "Maya",
    image: "maya-worried.png",
    text: "My grandfather said Professor Sen was searching for something hidden beneath this library. Then, one day, he vanished.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask what he was searching for",
            next: "professorSecret"
        },
        {
            text: "Return to the photograph",
            next: "showPhoto"
        }
    ]
},
professorSecret: {
    character: "Alex",
    image: "alex-worried.png",
    text: "Maybe the symbol is a map! Professor Sen could have been searching for something hidden in the library.",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Study the symbol carefully",
            next: "symbolMap"
        },
        {
            text: "Search the secret room again",
            next: "hiddenWall"
        }
    ]
},
symbolMap: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "Look at these lines! They form a map. I think it shows a location beneath the library.",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Follow the map",
            next: "undergroundPassage"
        },
        {
            text: "Take a photograph of the symbol",
            next: "photoSymbol"
        }
    ]
},
undergroundPassage: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The map leads to a narrow passage beneath the library. I think we're close to Professor Sen's secret.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Explore the passage",
            next: "undergroundChamber"
        }
    ]
},
undergroundChamber: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "Alex! There's a large metal door here. The same symbol is engraved on it.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the door",
            next: "metalDoor"
        },
        {
            text: "Look for another way in",
            next: "otherEntrance"
        }
    ]
},
metalDoor: {
    character: "Alex",
    image: "alex-worried.png",
    text: "There must be a way to unlock this door. Look! There are three unusual markings beside the symbol.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Study the markings",
            next: "doorPuzzle"
        },
        {
            text: "Ask Maya to examine them",
            next: "mayaPuzzle"
        }
    ]
},
doorPuzzle: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The markings look like three parts of a sequence. Maybe they need to be arranged in the correct order.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Try the sequence shown on the letter",
            next: "correctSequence"
        },
        {
            text: "Try a different sequence",
            next: "wrongSequence"
        }
    ]
},
correctSequence: {
    character: "Maya",
    image: "maya-happy.png",
    text: "It worked! The markings match the sequence on the letter. The door is opening!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Enter the chamber",
            next: "hiddenChamber"
        }
    ]
},
hiddenChamber: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Maya, look! This chamber is filled with old documents. There's a large wooden box on the table.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Open the wooden box",
            next: "woodenBox"
        },
        {
            text: "Examine the documents",
            next: "oldDocuments"
        }
    ]
},
woodenBox: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "There's a small golden key inside the box. It has the same symbol engraved on it!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Take the key",
            next: "goldenKey"
        }
    ]
},
goldenKey: {
    character: "Alex",
    image: "alex-happy.png",
    text: "This key must unlock something important. Look! There's a small keyhole beneath the wooden table.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Try the golden key",
            next: "hiddenDrawer"
        },
        {
            text: "Examine the key carefully",
            next: "keyClue"
        }
    ]
},
hiddenDrawer: {
    character: "Maya",
    image: "maya-happy.png",
    text: "It fits! The drawer is opening. There's an old journal inside.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Read the journal",
            next: "professorJournal"
        }
    ]
},
professorJournal: {
    character: "Alex",
    image: "alex-worried.png",
    text: "The journal says Professor Sen discovered an ancient underground archive. He wanted to protect it from people who would misuse its knowledge.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Read the final entry",
            next: "finalEntry"
        },
        {
            text: "Show the journal to Maya",
            next: "mayaJournal"
        }
    ]
},
finalEntry: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "Listen to this! 'If anyone finds this journal, the archive must remain hidden until someone worthy discovers it.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Find the underground archive",
            next: "archiveEntrance"
        },
        {
            text: "Discuss the message with Maya",
            next: "discussMessage"
        }
    ]
},
archiveEntrance: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Behind the wooden shelves, we've found another doorway. This must be the entrance to the underground archive!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Open the doorway",
            next: "undergroundArchive"
        },
        {
            text: "Search for another clue",
            next: "archiveClue"
        }
    ]
},
undergroundArchive: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "It's enormous! There are shelves full of ancient books, maps, and documents. Professor Sen really found something extraordinary.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Explore the archive",
            next: "archiveDiscovery"
        },
        {
            text: "Look for Professor Sen's records",
            next: "senRecords"
        }
    ]
},
archiveDiscovery: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Look at this map! It shows a network of hidden rooms beneath the entire town. The library is only the beginning!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Study the map",
            next: "townMap"
        },
        {
            text: "Look for another document",
            next: "senRecords"
        }
    ]
},
townMap: {
    character: "Maya",
    image: "maya-worried.png",
    text: "These markings show three locations around the town. I think Professor Sen left clues at each one.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Investigate the abandoned mansion",
            next: "abandonedMansion"
        },
        {
            text: "Investigate the old railway station",
            next: "oldStation"
        }
    ]
},
abandonedMansion: {
    character: "Alex",
    image: "alex-worried.png",
    text: "The mansion looks deserted, but someone has recently opened its front door. Professor Sen may have been here.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Enter the mansion",
            next: "mansionHall"
        },
        {
            text: "Look around outside",
            next: "mansionGarden"
        }
    ]
},
mansionHall: {
    character: "Maya",
    image: "maya-worried.png",
    text: "This place is full of dust. Wait! There's a framed photograph hanging on the wall.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the photograph",
            next: "mansionPhoto"
        },
        {
            text: "Search the hall",
            next: "mansionSearch"
        }
    ]
},
mansionPhoto: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Wait! This is Professor Arvind Sen. But who is the woman standing beside him?",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Look at the photograph closely",
            next: "mansionPhotoClue"
        },
        {
            text: "Ask Maya if she recognizes her",
            next: "recognizeWoman"
        }
    ]
},
mansionPhotoClue: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "There's a date written on the back of the photograph. It was taken just one day before Professor Sen disappeared!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya about the date",
            next: "photoDate"
        },
        {
            text: "Search for more photographs",
            next: "morePhotos"
        }
    ]
},
photoDate: {
    character: "Maya",
    image: "maya-worried.png",
    text: "That date is strange. My grandfather's diary mentions the same day. He wrote that Professor Sen was going to meet someone secretly.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask who Professor Sen was meeting",
            next: "secretMeeting"
        },
        {
            text: "Find the grandfather's diary",
            next: "grandfatherDiary"
        }
    ]
},
secretMeeting: {
    character: "Alex",
    image: "alex-worried.png",
    text: "Maybe the woman in the photograph was the person Professor Sen planned to meet. We need to find out who she was.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya about the woman",
            next: "recognizeWoman"
        },
        {
            text: "Search the mansion for letters",
            next: "mansionLetters"
        }
    ]
},
recognizeWoman: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "I recognize her! She's Dr. Meera Rao, a historian who worked with Professor Sen many years ago.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Search for Dr. Rao's letters",
            next: "mansionLetters"
        },
        {
            text: "Ask Maya about her work",
            next: "meeraHistory"
        }
    ]
},
mansionLetters: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Look at this! I found a bundle of old letters hidden in the mansion. Some of them have Professor Sen's signature.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Read the letters",
            next: "readMansionLetters"
        },
        {
            text: "Show the letters to Maya",
            next: "mayaLetters"
        }
    ]
},
meeraHistory: {
    character: "Maya",
    image: "maya-worried.png",
    text: "Dr. Meera Rao was researching an old secret connected to Professor Sen. I think her records could explain why they met.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Look for her research notes",
            next: "researchNotes"
        },
        {
            text: "Return to the old letters",
            next: "mansionLetters"
        }
    ]
},
researchNotes: {
    character: "Alex",
    image: "alex-worried.png",
    text: "These notes mention an underground archive beneath the old mansion. But there's something else—a name that appears again and again: Project Dawn.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya about Project Dawn",
            next: "projectDawn"
        },
        {
            text: "Search for more documents",
            next: "moreDocuments"
        }
    ]
},
projectDawn: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "Project Dawn was a secret research project. Professor Sen and Dr. Rao were both involved. I wonder what they were trying to protect.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Look for the project files",
            next: "projectFiles"
        },
        {
            text: "Read the old letters",
            next: "mansionLetters"
        }
    ]
},
projectFiles: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "I found a folder marked Project Dawn. It contains a map, several reports, and a photograph of an unfamiliar building.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the map",
            next: "dawnMap"
        },
        {
            text: "Read the reports",
            next: "dawnReports"
        }
    ]
},
dawnMap: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "This map marks three locations: the old mansion, the underground archive, and a place called the Dawn Observatory.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Find the Dawn Observatory",
            next: "dawnObservatory"
        },
        {
            text: "Study the reports first",
            next: "dawnReports"
        }
    ]
},
dawnObservatory: {
    character: "Alex",
    image: "alex-worried.png",
    text: "The observatory is marked on the edge of the town. There's a note beside it: 'The truth becomes clear when the first light arrives.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya what the note means",
            next: "dawnRiddle"
        },
        {
            text: "Read the Project Dawn reports",
            next: "dawnReports"
        }
    ]
},
dawnRiddle: {
    character: "Maya",
    image: "maya-worried.png",
    text: "The first light... Maybe it refers to sunrise. Perhaps the observatory reveals something important only at dawn.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Visit the observatory at sunrise",
            next: "observatoryVisit"
        },
        {
            text: "Read the Project Dawn reports",
            next: "dawnReports"
        }
    ]
},
observatoryVisit: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "We reached the Dawn Observatory just before sunrise. As the first sunlight enters through the glass roof, a hidden symbol appears on the floor!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the symbol",
            next: "dawnSymbol"
        },
        {
            text: "Look around the observatory",
            next: "observatorySearch"
        }
    ]
},
dawnSymbol: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "This is the same symbol we found in the underground archive! But here, it has a small circle in the centre. It must be an important clue.",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Compare it with the archive symbol",
            next: "compareSymbols"
        },
        {
            text: "Search beneath the symbol",
            next: "hiddenMechanism"
        }
    ]
},
compareSymbols: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The symbols are almost identical. The small circle is the only difference. Maybe it represents the centre of Project Dawn.",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Investigate the small circle",
            next: "circleClue"
        },
        {
            text: "Search beneath the symbol",
            next: "hiddenMechanism"
        }
    ]
},
circleClue: {
    character: "Maya",
    image: "maya-worried.png",
    text: "Look closely! The circle contains tiny letters: D, A, W, N. That's the name of the project!",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Search beneath the symbol",
            next: "hiddenMechanism"
        },
        {
            text: "Read the Project Dawn reports",
            next: "dawnReports"
        }
    ]
},
hiddenMechanism: {
    character: "Alex",
    image: "alex-worried.png",
    text: "There's a small mechanism beneath the symbol. It has three circular slots, each marked with a different letter.",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Ask Maya to examine the mechanism",
            next: "mechanismClue"
        },
        {
            text: "Try to understand the markings",
            next: "mechanismPuzzle"
        }
    ]
},
mechanismClue: {
    character: "Maya",
    image: "maya-worried.png",
    text: "The letters form a pattern. I think each slot represents one part of the word DAWN. But there are only three slots!",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Try the three-letter combination",
            next: "mechanismPuzzle"
        },
        {
            text: "Look for another clue",
            next: "mechanismHint"
        }
    ]
},
mechanismPuzzle: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Wait! The letter D is already fixed in the centre. The three rotating slots must be set to A, W, and N. That gives us the complete word DAWN!",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Set the letters A, W, N",
            next: "mechanismSolved"
        },
        {
            text: "Ask Maya to check the arrangement",
            next: "mechanismHint"
        }
    ]
},
mechanismSolved: {
    character: "Maya",
    image: "maya-happy.png",
    text: "It worked! A hidden compartment has opened beneath the symbol. There's an old metal case inside, marked with the words PROJECT DAWN.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Open the metal case",
            next: "dawnCase"
        },
        {
            text: "Inspect the case carefully",
            next: "caseInspection"
        }
    ]
},
dawnCase: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Inside the case are three things: a sealed envelope, a small glass disc, and a notebook bearing Professor Sen's initials.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Open the sealed envelope",
            next: "dawnEnvelope"
        },
        {
            text: "Examine the glass disc",
            next: "glassDisc"
        }
    ]
},
dawnEnvelope: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "The envelope contains a message from Professor Sen: 'If you have found this, Project Dawn is ready to be revealed. The glass disc holds the key to understanding everything.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the glass disc",
            next: "glassDisc"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
glassDisc: {
    character: "Alex",
    image: "alex-worried.png",
    text: "The glass disc is transparent, but tiny markings are etched around its edge. When I hold it towards the light, a hidden pattern appears!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Study the hidden pattern",
            next: "discPattern"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
discPattern: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "These markings form a sequence of numbers. They match the dates written in Professor Sen's old letters. The glass disc is a key to decoding his research!",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Compare the dates with the letters",
            next: "dateSequence"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
dateSequence: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The dates match perfectly! When arranged in order, they reveal a hidden message: 'Look beyond the stars, where the first light touches the earth.'",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Ask Maya to interpret the message",
            next: "starMessage"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
starMessage: {
    character: "Maya",
    image: "maya-worried.png",
    text: "Beyond the stars... Perhaps Professor Sen was referring to a planetarium or an astronomical observation. The first light might point to a particular star.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Search the observatory records",
            next: "starRecords"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
starRecords: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "I found an old observatory record. It mentions a rare alignment of three stars, observed on the night Project Dawn began.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Study the three-star alignment",
            next: "starAlignment"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
starAlignment: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "The three stars form a triangle. Its centre points to a location outside the town. Professor Sen must have hidden something there!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Mark the location on the map",
            next: "starLocation"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
starLocation: {
    character: "Alex",
    image: "alex-worried.png",
    text: "The location is marked near an abandoned research station in the hills. There's a handwritten note: 'Where the first light rests, the truth waits.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya about the research station",
            next: "researchStation"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
researchStation: {
    character: "Maya",
    image: "maya-worried.png",
    text: "I remember hearing about this station. Professor Sen used it for experiments involving light and astronomy. It was closed many years ago.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Plan a visit to the station",
            next: "stationVisit"
        },
        {
            text: "Read Professor Sen's notebook",
            next: "dawnNotebook"
        }
    ]
},
stationVisit: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The abandoned research station is covered in dust. Inside, we find an old telescope, a locked cabinet, and a strange diagram on the wall.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the telescope",
            next: "oldTelescope"
        },
        {
            text: "Study the wall diagram",
            next: "wallDiagram"
        }
    ]
},
oldTelescope: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "The telescope is still pointed towards the sky. Its viewing angle is marked in an old notebook. There's a symbol engraved near the eyepiece!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the engraved symbol",
            next: "telescopeSymbol"
        },
        {
            text: "Study the wall diagram",
            next: "wallDiagram"
        }
    ]
},
telescopeSymbol: {
    character: "Alex",
    image: "alex-worried.png",
    text: "The engraved symbol matches the one on the glass disc! Beneath it are the words: 'The lens reveals what the eye cannot see.'",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Look through the telescope",
            next: "telescopeView"
        },
        {
            text: "Study the wall diagram",
            next: "wallDiagram"
        }
    ]
},
telescopeView: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "Look! The lens reveals a faint pattern of lights on the distant hills. They form the same three-star triangle from the observatory records!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Mark the lights on the map",
            next: "lightMap"
        },
        {
            text: "Study the wall diagram",
            next: "wallDiagram"
        }
    ]
},
lightMap: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "I've marked the three lights on our map. They form a path leading to a hidden valley behind the hills. There's a small structure marked at its centre.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya about the hidden valley",
            next: "hiddenValley"
        },
        {
            text: "Return to the research station",
            next: "stationVisit"
        }
    ]
},
hiddenValley: {
    character: "Maya",
    image: "maya-worried.png",
    text: "There's an old legend about a hidden valley where Professor Sen conducted his final research. Could this be the place?",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Visit the hidden valley",
            next: "valleyVisit"
        },
        {
            text: "Study the wall diagram",
            next: "wallDiagram"
        }
    ]
},
valleyVisit: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "We reach the hidden valley. At its centre stands a small stone building. Above the entrance is the Project Dawn symbol.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Enter the stone building",
            next: "stoneBuilding"
        },
        {
            text: "Examine the Project Dawn symbol",
            next: "valleySymbol"
        }
    ]
},
stoneBuilding: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "Inside, we find a circular room with a glass ceiling. In the centre stands a strange machine, surrounded by three empty spaces for glass discs.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the machine",
            next: "dawnMachine"
        },
        {
            text: "Look for more glass discs",
            next: "glassDiscs"
        }
    ]
},
dawnMachine: {
    character: "Alex",
    image: "alex-worried.png",
    text: "This machine seems connected to Project Dawn. Three circular holders surround a central glass chamber. One of the holders has the same symbol as our glass disc.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Place the glass disc in the holder",
            next: "discHolder"
        },
        {
            text: "Search the room for instructions",
            next: "machineInstructions"
        }
    ]
},
discHolder: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "The glass disc fits perfectly! A soft light appears inside the machine, and a message begins to form on the glass ceiling: 'Two more pieces remain.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Search for the second piece",
            next: "secondPiece"
        },
        {
            text: "Read the machine instructions",
            next: "machineInstructions"
        }
    ]
},
secondPiece: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "Behind a loose stone panel, I find a second glass disc. This one has a crescent-shaped mark and a different set of tiny numbers.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the numbers",
            next: "secondDiscNumbers"
        },
        {
            text: "Search for the third piece",
            next: "thirdPiece"
        }
    ]
},
secondDiscNumbers: {
    character: "Maya",
    image: "maya-worried.png",
    text: "These numbers match the dates in Dr. Rao's research notes. The second disc must represent the next stage of Project Dawn.",
    background: "mysterious-symbol.jpg",
    choices: [
        {
            text: "Place the second disc in the machine",
            next: "secondDiscPlaced"
        },
        {
            text: "Search for the third piece",
            next: "thirdPiece"
        }
    ]
},
secondDiscPlaced: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The second disc slides into its holder. The machine glows brighter, and a hidden compartment opens beneath the central chamber. Inside is a small silver key!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Take the silver key",
            next: "silverKey"
        },
        {
            text: "Search for the third disc",
            next: "thirdPiece"
        }
    ]
},
silverKey: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "There's a tiny inscription on the key: 'The final piece rests where shadows meet the morning light.' It must be hidden somewhere in this building.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Search the eastern wall",
            next: "easternWall"
        },
        {
            text: "Look for the third glass disc",
            next: "thirdPiece"
        }
    ]
},
easternWall: {
    character: "Alex",
    image: "alex-worried.png",
    text: "The eastern wall has a narrow opening where the morning sunlight falls. Behind a stone panel, I find a small compartment with a symbol carved into it.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Use the silver key",
            next: "keyCompartment"
        },
        {
            text: "Examine the carved symbol",
            next: "wallCarving"
        }
    ]
},
keyCompartment: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "The key fits! The compartment opens, revealing the third glass disc. It has a sun-shaped marking and a message: 'Only when all three become one will Project Dawn awaken.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Take the third disc",
            next: "thirdDisc"
        },
        {
            text: "Read the message again",
            next: "sunMessage"
        }
    ]
},
thirdDisc: {
    character: "Alex",
    image: "alex-happy.png",
    text: "We have all three discs now! The first has a star marking, the second a crescent, and the third a sun. Together, they may activate the machine.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Place all three discs in the machine",
            next: "threeDiscs"
        },
        {
            text: "Ask Maya to examine the markings",
            next: "discMarkings"
        }
    ]
},
threeDiscs: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "The three discs are in place! The machine begins to glow. A beam of light rises through the glass ceiling, revealing a hidden image above us.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Examine the hidden image",
            next: "dawnImage"
        },
        {
            text: "Look for a control panel",
            next: "controlPanel"
        }
    ]
},
dawnImage: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "It's a map of the night sky! At its centre is a photograph of Professor Sen and Dr. Meera Rao standing beside a mysterious device. A message appears beneath it: 'Project Dawn was never meant to be a machine. It was meant to preserve knowledge for future generations.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya what this means",
            next: "dawnTruth"
        },
        {
            text: "Examine the photograph",
            next: "dawnPhotograph"
        }
    ]
},
dawnTruth: {
    character: "Maya",
    image: "maya-worried.png",
    text: "I think I understand now. Professor Sen and Dr. Rao wanted to protect important discoveries from being lost or misused. They created a hidden archive so future generations could learn from their work.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Find out where the archive is",
            next: "dawnArchive"
        },
        {
            text: "Examine the photograph",
            next: "dawnPhotograph"
        }
    ]
},

dawnPhotograph: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "This photograph was taken twenty years ago. Professor Sen and Dr. Rao were standing beside the original Project Dawn device. There is a date written on the back.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Follow the date",
            next: "dawnArchive"
        },
        {
            text: "Find the original research records",
            next: "dawnRecords"
        }
    ]
},

dawnArchive: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The map reveals the location of the original archive. It's beneath the observatory, in a chamber we haven't explored yet!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Open the archive entrance",
            next: "dawnEntrance"
        },
        {
            text: "Study the map again",
            next: "dawnMapAgain"
        }
    ]
},

dawnEntrance: {
    character: "Maya",
    image: "maya-worried.png",
    text: "There's a stone door with three circular symbols. The symbols match our three glass discs!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Activate the three symbols",
            next: "dawnDoorOpen"
        },
        {
            text: "Search for another entrance",
            next: "dawnRecords"
        }
    ]
},

dawnDoorOpen: {
    character: "Alex",
    image: "alex-happy.png",
    text: "The symbols glow together. The stone door slowly opens, revealing a huge underground archive filled with books, photographs and research documents.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Explore the archive",
            next: "dawnRecords"
        },
        {
            text: "Look for Professor Sen's final message",
            next: "finalMessage"
        }
    ]
},

dawnRecords: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "These records contain years of research. Project Dawn was designed to preserve scientific discoveries, historical knowledge and forgotten inventions.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Find Professor Sen's final message",
            next: "finalMessage"
        },
        {
            text: "Examine Dr. Rao's research",
            next: "raoResearch"
        }
    ]
},

raoResearch: {
    character: "Alex",
    image: "alex-worried.png",
    text: "Dr. Rao's notes reveal that she disagreed with Professor Sen about how the archive should be protected. She wanted it to become accessible to everyone.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Read Professor Sen's final message",
            next: "finalMessage"
        },
        {
            text: "Find Dr. Rao's personal letter",
            next: "raoLetter"
        }
    ]
},

raoLetter: {
    character: "Maya",
    image: "maya-worried.png",
    text: "Dear Professor Sen, knowledge loses its purpose when it is hidden forever. Promise me that one day the archive will be shared with the world.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Find Professor Sen's response",
            next: "finalMessage"
        },
        {
            text: "Discuss the letter",
            next: "discussDawn"
        }
    ]
},

discussDawn: {
    character: "Alex",
    image: "alex-worried.png",
    text: "Dr. Rao wasn't trying to destroy the project. She wanted to make sure its discoveries could help people. Perhaps that was the real purpose of Project Dawn.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Read the final message",
            next: "finalMessage"
        },
        {
            text: "Explore the archive once more",
            next: "dawnRecords"
        }
    ]
},

finalMessage: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "We found it! Professor Sen's final message reads: 'To whoever discovers Project Dawn: knowledge belongs to everyone. Protect it, question it, and share it responsibly. The future depends on what you do with it.'",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Decide the future of Project Dawn",
            next: "dawnDecision"
        },
        {
            text: "Discuss the message with Maya",
            next: "dawnDiscussion"
        }
    ]
},

dawnDiscussion: {
    character: "Alex",
    image: "alex-happy.png",
    text: "Professor Sen and Dr. Rao had different ideas, but they shared the same goal. They wanted future generations to benefit from their discoveries.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Make a decision about the archive",
            next: "dawnDecision"
        },
        {
            text: "Read the message again",
            next: "finalMessage"
        }
    ]
},

dawnDecision: {
    character: "Maya",
    image: "maya-happy.png",
    text: "We have a choice. We can keep the archive hidden, or work with trusted historians and researchers to make its knowledge available safely.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Share the discoveries responsibly",
            next: "dawnEnding"
        },
        {
            text: "Protect the archive until it is ready",
            next: "protectedEnding"
        }
    ]
},

dawnEnding: {
    character: "Alex",
    image: "alex-happy.png",
    text: "We decide to document the archive and contact trusted researchers. Project Dawn will finally fulfil its purpose. The discoveries will reach the world, and the story of Professor Sen and Dr. Rao will never be forgotten. THE END.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Play again",
            next: "start"
        }
    ]
},

protectedEnding: {
    character: "Maya",
    image: "maya-happy.png",
    text: "We decide to protect the archive while its records are carefully verified. There is still much to learn, but we now understand the truth behind Project Dawn. THE END.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Play again",
            next: "start"
        }
    ]
},

dawnMapAgain: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The map contains another small marking near the observatory. It points to the same underground chamber.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Go to the archive entrance",
            next: "dawnEntrance"
        },
        {
            text: "Read the research records",
            next: "dawnRecords"
        }
    ]
},

wrongSequence: {
    character: "Alex",
    image: "alex-worried.png",
    text: "Nothing happened. That wasn't the right sequence. We need to look for another clue.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Read the letter again",
            next: "readLetter"
        },
        {
            text: "Ask Maya to examine the markings",
            next: "mayaPuzzle"
        }
    ]
},
mayaPuzzle: {
    character: "Maya",
    image: "maya-worried.png",
    text: "These markings remind me of something my grandfather once showed me. I think the order matters.",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Ask Maya to explain the sequence",
            next: "mayaSequence"
        },
        {
            text: "Return to the door",
            next: "metalDoor"
        }
    ]
},
mayaSequence: {
    character: "Maya",
    image: "maya-happy.png",
    text: "My grandfather taught me this pattern. The three markings represent the past, the present, and the future. Try them in that order!",
    background: "secret-room.jpg",
    choices: [
        {
            text: "Try the sequence",
            next: "correctSequence"
        },
        {
            text: "Ask Maya about her grandfather",
            next: "grandfatherStory"
        }
    ]
},
bookshelf: {
    character: "Alex",
    image: "alex-worried.png",
    text: "Wait! There's a strange symbol carved into this bookshelf.",
    background: "mysterious-symbol.jpg",
    choices: []
},
   readLetter: {
    character: "Alex",
    image: "alex-surprised.png",
    text: "The letter says: 'Meet me where the old clock stands at midnight.'",
    background: "library.jpg",
    choices: [
        {
            text: "Find the old clock",
            next: "oldClock"
        },
        {
            text: "Ask Maya what she thinks",
            next: "mayaThinks"
        }
    ]
},
noticeSeal: {
    character: "Maya",
    image: "maya-surprised.png",
    text: "Wait... there's something unusual about this seal!",
    background: "library.jpg",
    choices: [
        {
            text: "Look closely at the seal",
            next: "examineSeal"
        }
    ]
},
recognizeSymbol: {
    character: "Maya",
    image: "maya-worried.png",
    text: "I've seen this symbol somewhere before... but where?",
    background: "mysterious-symbol.jpg",
    choices: [
    {
        text: "Check the old books",
        next: "oldBooks"
    },
    {
        text: "Ask the librarian",
        next: "librarian"
    }
]
},
    examineSeal: {
        character: "Maya",
        image: "maya-worried.png",
        text: "The seal has a strange symbol. I've seen this symbol before!",
        background: "library.jpg",
       choices: [
    {
        text: "Think about where the symbol appeared",
        next: "recognizeSymbol"
    }
]
    },
        showLetter: {
        character: "Maya",
        image: "maya-worried.png",
        text: "The librarian recognises the handwriting. He looks surprised!",
        background: "library.jpg",
        choices: []
    },

    describeSymbol: {
        character: "Alex",
        text: "The librarian says the symbol belongs to an old secret society.",
        background: "library.jpg",
        choices: []
    },
    oldClock: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "There it is! The old clock is standing near the back wall.",
        background: "old-clock.jpg",
        choices: []
    },

    mayaThinks: {
        character: "Maya",
        image: "maya-happy.png",
        text: "I think someone wants us to discover something hidden in this library.",
        background: "library-corner.jpg",
        choices: []
    }

};

// Missing scenes added to complete the story routes

Object.assign(story, {

    moreClues: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "We should examine the hidden wall and the photograph again. There may be another clue.",
        background: "secret-room.jpg",
        choices: [
            { text: "Examine the hidden wall", next: "hiddenWall" },
            { text: "Look at the photograph", next: "showPhoto" }
        ]
    },

    photoSymbol: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "I've saved the symbol. Its lines seem to point towards another passage.",
        background: "mysterious-symbol.jpg",
        choices: [
            { text: "Follow the map", next: "undergroundPassage" },
            { text: "Study the symbol again", next: "symbolMap" }
        ]
    },

    otherEntrance: {
        character: "Alex",
        image: "alex-worried.png",
        text: "We found another narrow entrance. It appears to lead to the same chamber.",
        background: "secret-room.jpg",
        choices: [
            { text: "Enter the passage", next: "metalDoor" },
            { text: "Return to the main door", next: "undergroundChamber" }
        ]
    },

    oldDocuments: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "These documents contain Professor Sen's research notes. One mentions a hidden key.",
        background: "secret-room.jpg",
        choices: [
            { text: "Open the wooden box", next: "woodenBox" },
            { text: "Read the journal", next: "professorJournal" }
        ]
    },

    keyClue: {
        character: "Maya",
        image: "maya-worried.png",
        text: "The markings on the key match the symbol on the hidden drawer.",
        background: "secret-room.jpg",
        choices: [
            { text: "Try the key in the drawer", next: "hiddenDrawer" },
            { text: "Examine the wooden box", next: "woodenBox" }
        ]
    },

    mayaJournal: {
        character: "Maya",
        image: "maya-worried.png",
        text: "Professor Sen's journal suggests that the archive is only the beginning of a much larger mystery.",
        background: "secret-room.jpg",
        choices: [
            { text: "Read the final entry", next: "finalEntry" },
            { text: "Find the archive entrance", next: "archiveEntrance" }
        ]
    },

    discussMessage: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "We must decide whether the knowledge in the archive should remain hidden or be shared responsibly.",
        background: "secret-room.jpg",
        choices: [
            { text: "Find the archive", next: "archiveEntrance" },
            { text: "Read the journal again", next: "professorJournal" }
        ]
    },

    archiveClue: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "There is another marking beside the doorway. It appears to be a reference to Professor Sen's records.",
        background: "secret-room.jpg",
        choices: [
            { text: "Enter the archive", next: "undergroundArchive" },
            { text: "Look for the records", next: "archiveDiscovery" }
        ]
    },

    senRecords: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "We found Professor Sen's records. They contain references to several locations around the town.",
        background: "secret-room.jpg",
        choices: [
            { text: "Study the town map", next: "townMap" },
            { text: "Investigate Project Dawn", next: "projectDawn" }
        ]
    },

    oldStation: {
        character: "Maya",
        image: "maya-worried.png",
        text: "The old railway station may contain another clue about Professor Sen's disappearance.",
        background: "secret-room.jpg",
        choices: [
            { text: "Investigate the mansion instead", next: "abandonedMansion" },
            { text: "Return to the archive", next: "undergroundArchive" }
        ]
    },

    mansionGarden: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "Behind the mansion, we discover footprints leading towards a small storage room.",
        background: "secret-room.jpg",
        choices: [
            { text: "Enter the mansion", next: "mansionHall" },
            { text: "Search for documents", next: "mansionSearch" }
        ]
    },

    mansionSearch: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "We find an old box containing photographs and letters.",
        background: "secret-room.jpg",
        choices: [
            { text: "Examine the photograph", next: "mansionPhoto" },
            { text: "Read the letters", next: "mansionLetters" }
        ]
    },

    morePhotos: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "Another photograph shows Professor Sen meeting Dr. Meera Rao.",
        background: "secret-room.jpg",
        choices: [
            { text: "Ask Maya about the woman", next: "recognizeWoman" },
            { text: "Study the research notes", next: "researchNotes" }
        ]
    },

    grandfatherDiary: {
        character: "Maya",
        image: "maya-worried.png",
        text: "My grandfather's diary confirms that Professor Sen met Dr. Rao shortly before he disappeared.",
        background: "secret-room.jpg",
        choices: [
            { text: "Read the old letters", next: "mansionLetters" },
            { text: "Study the research notes", next: "researchNotes" }
        ]
    },

    readMansionLetters: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "The letters reveal that Professor Sen and Dr. Rao were working together on a project called Dawn.",
        background: "secret-room.jpg",
        choices: [
            { text: "Ask Maya about Project Dawn", next: "projectDawn" },
            { text: "Read the research notes", next: "researchNotes" }
        ]
    },

    mayaLetters: {
        character: "Maya",
        image: "maya-worried.png",
        text: "These letters explain why Dr. Rao wanted the discoveries to be shared with future generations.",
        background: "secret-room.jpg",
        choices: [
            { text: "Read the letters", next: "readMansionLetters" },
            { text: "Investigate Project Dawn", next: "projectDawn" }
        ]
    },

    moreDocuments: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "We find another folder containing reports about the Dawn Observatory.",
        background: "secret-room.jpg",
        choices: [
            { text: "Study the map", next: "dawnMap" },
            { text: "Read the reports", next: "dawnReports" }
        ]
    },

    dawnReports: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "The reports describe experiments involving astronomy, light and an unusual underground machine.",
        background: "secret-room.jpg",
        choices: [
            { text: "Visit the observatory", next: "dawnObservatory" },
            { text: "Examine the hidden symbol", next: "dawnSymbol" }
        ]
    },

    observatorySearch: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "Behind an old cabinet, we discover a drawing of the symbol on the observatory floor.",
        background: "secret-room.jpg",
        choices: [
            { text: "Examine the symbol", next: "dawnSymbol" },
            { text: "Look through the telescope", next: "oldTelescope" }
        ]
    },

    mechanismHint: {
        character: "Maya",
        image: "maya-happy.png",
        text: "Remember the word DAWN. The letters A, W and N belong in the three rotating slots.",
        background: "mysterious-symbol.jpg",
        choices: [
            { text: "Try the combination", next: "mechanismPuzzle" },
            { text: "Solve the mechanism", next: "mechanismSolved" }
        ]
    },

    caseInspection: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "The metal case has three compartments. One contains an envelope, another a glass disc, and the last a notebook.",
        background: "secret-room.jpg",
        choices: [
            { text: "Open the envelope", next: "dawnEnvelope" },
            { text: "Examine the glass disc", next: "glassDisc" }
        ]
    },

    dawnNotebook: {
        character: "Alex",
        image: "alex-worried.png",
        text: "Professor Sen's notebook describes the three glass discs and the hidden research station.",
        background: "secret-room.jpg",
        choices: [
            { text: "Examine the glass disc", next: "glassDisc" },
            { text: "Find the research station", next: "researchStation" }
        ]
    },

    wallDiagram: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "The diagram shows three points of light forming a triangle. It matches the observatory records.",
        background: "mysterious-symbol.jpg",
        choices: [
            { text: "Examine the telescope", next: "oldTelescope" },
            { text: "Study the light pattern", next: "telescopeView" }
        ]
    },

    glassDiscs: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "There must be three discs connected to the machine. We should examine the first one before searching for the others.",
        background: "secret-room.jpg",
        choices: [
            { text: "Examine the machine", next: "dawnMachine" },
            { text: "Find the second disc", next: "secondPiece" }
        ]
    },

    thirdPiece: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "The third piece may be hidden near the eastern wall, where the morning sunlight enters the room.",
        background: "secret-room.jpg",
        choices: [
            { text: "Search the eastern wall", next: "easternWall" },
            { text: "Examine the silver key", next: "silverKey" }
        ]
    },

    sunMessage: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "The message confirms that all three discs must be brought together to activate Project Dawn.",
        background: "mysterious-symbol.jpg",
        choices: [
            { text: "Find the third disc", next: "thirdDisc" },
            { text: "Open the key compartment", next: "keyCompartment" }
        ]
    },

    valleySymbol: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "The symbol on the building matches the one on the glass disc. This must be the right place.",
        background: "mysterious-symbol.jpg",
        choices: [
            { text: "Enter the building", next: "stoneBuilding" },
            { text: "Examine the machine", next: "dawnMachine" }
        ]
    },

    machineInstructions: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "The instructions explain that the machine requires three glass discs to activate.",
        background: "secret-room.jpg",
        choices: [
            { text: "Place the first disc", next: "discHolder" },
            { text: "Search for the second disc", next: "secondPiece" }
        ]
    },

    discMarkings: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "The three markings represent a star, a crescent and the sun. Together they form the complete symbol of Project Dawn.",
        background: "mysterious-symbol.jpg",
        choices: [
            { text: "Place the three discs", next: "threeDiscs" },
            { text: "Examine the hidden image", next: "dawnImage" }
        ]
    },

    controlPanel: {
        character: "Alex",
        image: "alex-surprised.png",
        text: "The control panel displays a message. The machine has revealed an image connected to Professor Sen's research.",
        background: "secret-room.jpg",
        choices: [
            { text: "Examine the image", next: "dawnImage" },
            { text: "Ask Maya what it means", next: "dawnTruth" }
        ]
    },

    wallCarving: {
        character: "Maya",
        image: "maya-surprised.png",
        text: "The carving shows a sun above a narrow doorway. The silver key must belong to the compartment beneath it.",
        background: "mysterious-symbol.jpg",
        choices: [
            { text: "Use the silver key", next: "keyCompartment" },
            { text: "Examine the third disc", next: "thirdDisc" }
        ]
    }

});

const dialogueText = document.getElementById("dialogueText");
const characterName = document.getElementById("characterName");
const choicesContainer = document.getElementById("choices");
const backgroundElement = document.querySelector(".background");
const characterElement = document.getElementById("character");


function showScene(sceneName) {

    const scene = story[sceneName];

    // Check whether the scene exists
    if (!scene) {
        console.error("Scene not found:", sceneName);
        dialogueText.textContent = "Scene not found: " + sceneName;
        choicesContainer.innerHTML = "";
        return;
    }

    // Set background
    backgroundElement.style.backgroundImage =
        `url("${scene.background || "library.jpg"}")`;

    // Set character name
    characterName.textContent = scene.character || "";

    // Set character image and position
    if (scene.character === "Maya") {

        characterElement.src =
            scene.image || "maya-transparent.png";

        characterElement.style.left = "auto";
        characterElement.style.right = "100px";

    } else {

        characterElement.src =
            scene.image || "alex-transparent.png";

        characterElement.style.right = "auto";
        characterElement.style.left = "100px";
    }

    // Restart character entrance animation
    characterElement.style.animation = "none";
    characterElement.offsetHeight;

    if (scene.character === "Maya") {
        characterElement.style.animation =
            "mayaEnter 1s ease forwards";
    } else {
        characterElement.style.animation =
            "alexEnter 1s ease forwards";
    }

    // Set character expression
    characterElement.style.filter =
        scene.expression || "none";

    // Display dialogue
    dialogueText.textContent = scene.text || "";

    // Clear previous choices
    choicesContainer.innerHTML = "";

    // Display new choices
    (scene.choices || []).forEach(function(choice) {

        const button = document.createElement("button");

        button.textContent = choice.text;

        button.addEventListener("click", function() {
            showScene(choice.next);
        });

        choicesContainer.appendChild(button);

    });

}

// Start the game
showScene("start");
