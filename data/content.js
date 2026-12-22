/* =====================================================================
   PORTFOLIO CONTENT
   This is the ONLY file you need to edit each week.

   Rules:
   - Keep text inside "double quotes".
   - Keep the comma at the end of each line and after each }.
   - Pictures go in the images folder, videos in the videos folder.
   ===================================================================== */

window.PORTFOLIO = {

  /* How many weeks the semester has. One mushroom place is drawn for each. */
  totalWeeks: 15,

  /* ---------------- WEEKLY PROGRESS ----------------
     Copy this block and paste it between the [ ] below. Change the text.
     Each week gets its own page on the site.
     More parts you can add (pictures, circuits, tables, code, papers, main
     numbers, outcome) are shown in data/week-example.js.

    {
      week: 1,
      title: "Short title of the week",
      tag: "Design",
      objective: "What we wanted to do this week.",
      tasks: [
        { name: "First task", text: "What we did.", image: "images/week01-board.jpg", caption: "What the picture shows." },
        { name: "Second task", text: "What we did and what we found." }
      ],
      video: "",
      outcome: "What we finished, and what is next."
    },
  */
  weeks: [

    /* ---------- WEEK 1 ---------- */
    {
      week: 1,
      title: "New VLC receiver with the OPT101 sensor",
      tag: "Design",
      objective: "To replace the Semester 1 light receiver with a simpler one built around the OPT101, and to prove that it can read light pulses accurately.",
      tasks: [
        {
          name: "Why we changed the design",
          text: "The Semester 1 receiver needed a photodiode, two amplifier stages and a comparator that we adjusted by hand. The OPT101 has the photodiode and its amplifier in one chip, so it needs only two resistors before the ESP32. The ESP32 code now decides what is light and what is dark."
        },
        {
          name: "Wiring the OPT101 module",
          text: "We followed the datasheet, because one pin on the module is labelled GND but the OPT101 chip has no GND pin.",
          points: [
            "VCC goes to 5 V, and 1M is joined to OUT.",
            "−V and COM go to the ESP32 ground.",
            "The pad labelled GND is left unconnected."
          ]
        },
        {
          name: "Protecting the ESP32",
          text: "With a 5 V supply the sensor output can reach about 3.85 V, which is too high for an ESP32 pin. Two 10 kΩ resistors halve it, so GPIO34 never sees more than about 1.9 V.",
          image: "images/week01-receiver-circuit.svg",
          caption: "The new receiver circuit."
        },
        {
          name: "Checking that the sensor works",
          text: "Our first readings were confusing, because moving the boards by hand shaded the sensor. We fixed both boards 40 cm apart and changed only the LED. The light then gave a clear step of about 400 mV."
        },
        {
          name: "Checking the timing",
          text: "We sent a light signal that was 20 ms on and 20 ms off. The receiver measured 20.00 to 20.02 ms on and 19.98 to 20.00 ms off."
        }
      ],
      numbers: [
        { value: "400 mV", label: "step when the LED turns on, at 40 cm" },
        { value: "20.02 ms", label: "longest reading of a 20 ms flash" },
        { value: "1.9 V", label: "highest voltage at the ESP32 pin" }
      ],
      sections: [
        {
          title: "Old and new receiver",
          table: [
            ["Part", "Semester 1", "New design"],
            ["Light sensor", "BPW34 photodiode", "OPT101"],
            ["Amplifier", "MCP602, two stages", "Inside the OPT101"],
            ["Light or dark decision", "LM393 comparator", "ESP32 code"],
            ["Threshold", "Set by hand with a potentiometer", "Set by the code from the signal"]
          ]
        },
        {
          title: "Sensor readings",
          table: [
            ["Condition", "Reading at GPIO34"],
            ["Sensor covered", "142 mV, the lowest the ESP32 can read"],
            ["Room light only", "881 to 890 mV"],
            ["Room light and LED at 40 cm", "1267 to 1340 mV"]
          ]
        }
      ],
      files: [
        { name: "Texas Instruments, OPT101 datasheet", link: "https://www.ti.com/lit/ds/symlink/opt101.pdf" }
      ],
      outcome: "The new receiver works and measures light pulses accurately. Next, we build the LoRa circuit."
    },

    /* ---------- WEEK 2 ----------
       Add your own test results, pin connections and photos here. */
    {
      week: 2,
      title: "LoRa circuit for the sensor readings",
      tag: "Hardware",
      objective: "To make the LoRa circuit that carries the sensor readings from the mushroom house to a receiver far away.",
      tasks: [
        {
          name: "Two ESP32 boards",
          text: "The link uses two ESP32 boards. One is the sensor transmitter in the mushroom house. The other is the receiver.",
          image: "images/week02-lora-link.svg",
          caption: "How the readings travel."
        },
        {
          name: "Sensors on the transmitter",
          text: "The transmitter node is designed for two sensors: a DHT22 for temperature and humidity, and an MH-Z19C for carbon dioxide."
        },
        {
          name: "Working conditions",
          text: "The node must work in a cooled mushroom house, at about 20 to 23 °C and high humidity."
        },
        {
          name: "Code",
          text: "We write the code for both boards in VS Code with PlatformIO."
        }
      ],
      sections: [
        {
          title: "Why LoRa",
          text: "Wi-Fi does not reach across several sheds, and wet sawdust bags weaken it. LoRa reaches further, uses little power and gets through walls. It sends only small amounts of data, which is enough for sensor readings."
        }
      ],
      outcome: "We made the LoRa circuit. Next, we complete both links."
    },

    /* ---------- WEEK 3 ---------- */
    {
      week: 3,
      title: "Completing the VLC and LoRa links",
      tag: "Testing",
      objective: "To complete both links, and to send ON, OFF and SPEED commands reliably by light.",
      tasks: [
        {
          name: "A light code for commands",
          text: "The length of each flash carries the meaning. A long start flash begins a message, a short flash is a 0 and a longer flash is a 1. Each message holds one command byte and the same byte with every bit flipped. If the two do not match, the receiver rejects the message.",
          image: "images/week03-pulse-code.svg",
          caption: "Flash lengths. Every flash is followed by 25 ms of darkness."
        },
        {
          name: "Cleaning the signal in code",
          text: "The receiver uses no extra filter parts. The ESP32 code does the work.",
          points: [
            "It averages the last 10 ms of readings, which cancels the 100 Hz flicker of room lamps.",
            "It places the light and dark levels from the signal itself, so they follow the room light.",
            "It ignores any change shorter than 5 ms."
          ]
        },
        {
          name: "Finding the inverted light",
          text: "At first the receiver saw pulses but no commands. We printed the length of every light and dark period, and found that light and dark were swapped. The fault was in the transmitter: the MOSFET gate was on GND, and GPIO17 was on the drain."
        },
        {
          name: "Correcting the transmitter",
          text: "After the first rewiring the LED stayed on, because drain and source were swapped. We corrected them and added two resistors. The 220 Ω resistor protects the ESP32 pin, and the 10 kΩ resistor keeps the LED off while the ESP32 starts.",
          image: "images/week03-transmitter-circuit.svg",
          caption: "The corrected transmitter circuit."
        },
        {
          name: "Stopping safely when the light is blocked",
          text: "The transmitter repeats its command about every 1.3 s. If the receiver gets no valid message for 4 s, it sets the motor output to 0% and prints LINK LOST."
        },
        {
          name: "LoRa link",
          text: "We completed the LoRa transmitter and receiver circuits that we started in Week 2."
        }
      ],
      numbers: [
        { value: "±1 ms", label: "error in the measured flash length" },
        { value: "17 of 17", label: "messages decoded from a recorded signal" },
        { value: "4 s", label: "until the output stops when the light is lost" }
      ],
      sections: [
        {
          title: "How a flash is read",
          table: [
            ["Meaning", "Sent", "Accepted by the receiver"],
            ["Start of a message", "100 ms", "75 to 160 ms"],
            ["Bit 0", "25 ms", "12 to 40 ms"],
            ["Bit 1", "55 ms", "40 to 75 ms"]
          ]
        },
        {
          title: "What we learned",
          points: [
            "Look at the raw signal before changing the code. The two hardest faults were in the wiring.",
            "Fix the boards in place and change one thing at a time.",
            "Leave room for error. Each flash can be 15 ms wrong and still be read correctly as a 0 or a 1."
          ]
        }
      ],
      files: [
        { name: "Smith, The Scientist and Engineer's Guide to DSP, Chapter 15: Moving Average Filters", link: "https://www.dspguide.com/ch15.htm" },
        { name: "Texas Instruments SCEA046, Understanding Schmitt Triggers", link: "https://www.ti.com/lit/pdf/scea046" },
        { name: "Vishay 80071, Data Formats for IR Remote Control", link: "https://www.vishay.com/docs/80071/dataform.pdf" }
      ],
      outcome: "ON, OFF and SPEED commands now arrive reliably by light, and the LoRa circuits are complete. Next, we connect the motor driver and test the light link from 20 to 100 cm."
    }

  ],

  /* ---------------- PHOTOS ----------------
     The Photos section and its menu link appear when you add the first one.

    { src: "images/week01-board.jpg", tag: "Week 1", title: "New receiver board", cap: "What the picture shows." },
  */
  photos: [

  ],

  /* ---------------- RESULTS ----------------
     When you have a result, fill in value and note.
     value : the main number, for example "12 of 15"
     note  : one sentence that explains it
     image : a chart or picture, or ""                                    */
  results: [
    {
      title: "Timing of the light link",
      question: "How accurately does the receiver measure each flash?",
      value: "±1 ms",
      note: "Flashes of 25 ms were measured as 24 to 26 ms. An error of up to 15 ms can still be read correctly.",
      image: ""
    },
    {
      title: "Light link across the room",
      question: "How many commands arrive correctly at different distances?",
      value: "", note: "", image: ""
    },
    {
      title: "Harvest-stage detection",
      question: "How often does the camera model name the growth stage correctly?",
      value: "", note: "", image: ""
    }
  ],

  /* ---------------- DEMO VIDEO ----------------
     A YouTube link (best for big videos), or a file like "videos/demo.mp4".
     Keep a file under 25 MB, the limit for uploading on the GitHub website.
     The video appears under Results when you fill this in.               */
  demoVideo: "",
  demoCaption: ""
};
