/* =====================================================================
   EXAMPLE OF ONE WEEK, WITH EVERY PART YOU CAN USE
   This file is not shown on the site. Copy from the { to the }, paste it
   between the [ ] under "weeks" in content.js, and change the text.
   Delete any part you do not need. Only week and title are required.
   ===================================================================== */

    {
      week: 1,
      title: "Comparator integration and system testing",
      tag: "Testing",

      objective: "To join the LM393 comparator to the amplifier and test the whole receiver.",

      /* Key progress and engineering tasks. Only name and text are needed. */
      tasks: [
        {
          name: "Comparator connection",
          text: "We connected the amplifier output to the LM393 through a 1 kΩ resistor.",
          image: "images/week01-board.jpg",
          caption: "The finished receiver on a dot board."
        },
        {
          name: "Test 1, phone flashlight",
          text: "The circuit detected the 266 Hz flicker of a phone flashlight.",
          points: ["A smaller point.", "Another smaller point."],
          images: [
            { src: "images/week01-scope1.jpg", caption: "Before the comparator." },
            { src: "images/week01-scope2.jpg", caption: "After the comparator." }
          ]
        }
      ],

      /* Main numbers, shown large */
      numbers: [
        { value: "43 of 50", label: "messages received correctly" },
        { value: "0.0155", label: "bit error rate" }
      ],

      /* Longer parts with their own heading, such as a circuit explanation */
      sections: [
        {
          title: "Circuit design",
          image: "images/week01-circuit.png",
          caption: "The receiver circuit in Proteus.",
          text: [
            "First paragraph.",
            "Second paragraph."
          ]
        },
        {
          title: "Test results",
          table: [
            ["Light source", "Frequency", "Detected"],
            ["Phone flashlight", "266 Hz", "Yes"],
            ["VLC transmitter", "38 kHz", "No"]
          ]
        },
        {
          title: "Code",
          code: `void setup() {
  pinMode(34, INPUT);
}`
        }
      ],

      /* Research papers and documents. Use a link, or "files/paper.pdf" */
      files: [
        { name: "Zhu and Chen (2020), Visible Light Communication System Based on White LED", link: "https://doi.org/..." }
      ],

      /* YouTube link, Google Drive link, or a file in the videos folder */
      video: "",
      videoCaption: "",

      outcome: "The objective was met. The receiver works from 160 Hz to 16 kHz."
    },
