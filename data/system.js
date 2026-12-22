/* =====================================================================
   SYSTEM DESIGN AND CIRCUITS  (the "Design" section)
   Edit this file when the design changes. Same rules as content.js:
   text inside "double quotes", a comma after every line and every }.
   To add a picture, put it in the images folder and fill in image.
   ===================================================================== */

window.SYSTEM = {

  /* The big block diagram, for example "images/architecture.png". "" = none */
  architecture: "",
  architectureCaption: "",

  /* ---------------- PARTS OF THE SYSTEM ---------------- */
  parts: [
    {
      title: "Environmental network",
      text: "Sri Lankan farmers use bagged substrate, not soil, so we measure the air in the room.",
      points: [
        { name: "Sensors", text: "DHT22 for temperature and humidity, MH-Z19C for carbon dioxide." },
        { name: "Processing", text: "An ESP32 microcontroller reads the sensors." }
      ],
      image: "", caption: ""
    },
    {
      title: "Hybrid wireless communication",
      text: "Each kind of data gets the link that suits it.",
      points: [
        { name: "Uplink, LoRa", text: "SX1278 modules send the sensor readings and short text alerts. The sub-GHz signal gets through walls and wet grow bags." },
        { name: "Downlink, visible light", text: "An LED carries the commands, and the length of each flash is a 0 or a 1. An OPT101 light sensor receives them." },
        { name: "Photos, Wi-Fi", text: "Pictures are too large for LoRa, so Wi-Fi is kept only for them." }
      ],
      image: "", caption: ""
    },
    {
      title: "Edge AI and computer vision",
      text: "Images are processed on site, so the farm does not depend on an unstable rural internet connection.",
      points: [
        { name: "Growth stages", text: "A YOLOv5 model sorts the mushrooms into pinning, growing and ready to harvest." },
        { name: "Harvest day", text: "The stages are used to predict the best day to harvest, before the mushrooms over-ripen." }
      ],
      image: "", caption: ""
    }
  ],

  /* ---------------- CIRCUITS ---------------- */
  boards: [
    {
      title: "VLC transmitter",
      text: "Turns each command into flashes of light.",
      image: "images/week03-transmitter-circuit.svg", caption: "",
      points: [
        { name: "LED switching", text: "GPIO17 of the ESP32 controls an IRLZ44N MOSFET, which switches an LED on a 5 V supply." },
        { name: "Pin protection", text: "A 220 Ω resistor protects the ESP32 pin from switching spikes." },
        { name: "Safe start", text: "A 10 kΩ resistor to ground keeps the LED off while the ESP32 starts." }
      ]
    },
    {
      title: "VLC receiver",
      text: "Turns the flashes back into commands.",
      image: "images/week01-receiver-circuit.svg", caption: "",
      points: [
        { name: "Sensor", text: "The OPT101 has a photodiode and its amplifier in one chip." },
        { name: "Voltage divider", text: "Two 10 kΩ resistors halve the output, so GPIO34 sees 1.9 V at most." },
        { name: "Code", text: "The ESP32 filters the signal, times each flash and checks every message." }
      ]
    },
    {
      title: "LoRa sensor link",
      text: "Sends the room readings to a receiver far away.",
      image: "images/week02-lora-link.svg", caption: "",
      points: [
        { name: "Transmitter", text: "An ESP32 in the mushroom house, designed for a DHT22 and an MH-Z19C." },
        { name: "Receiver", text: "A second ESP32, away from the house." }
      ]
    }
  ]
};
