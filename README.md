# Intelligent Greenhouse Monitoring System based on IoT and Machine Learning

Final year project portfolio, Semester 2 (EE406)
Department of Electrical and Electronic Engineering, University of Peradeniya, Sri Lanka

## About the project

Oyster mushrooms need steady air, but most mushroom farms in Sri Lanka are small sheds where staff check the climate by hand. We are building a system that watches the growing room and controls it automatically.

1. **Sense:** an ESP32 node measures temperature, humidity and carbon dioxide.
2. **Send:** the readings travel by LoRa radio to a receiver far from the house.
3. **Count:** a camera sends photos to a server, where a YOLOv5 model counts the mushrooms and finds their growth stage.
4. **Decide:** the server works out what the room needs.
5. **Control:** an LED sends the command by visible light (VLC) to switch the fan and the mister.

## Main parts

| Part | Used for |
| --- | --- |
| ESP32 | Sensor node, LoRa receiver, VLC transmitter and VLC receiver |
| DHT22 | Temperature and humidity |
| MH-Z19C | Carbon dioxide |
| LoRa | Sending sensor readings over a long distance |
| OPT101 | Receiving commands by light |
| IRLZ44N MOSFET | Switching the LED |
| YOLOv5 | Counting mushrooms and finding their growth stage |

## What is in this portfolio

- An interactive picture of how the system works
- The system design and circuits
- Weekly progress for Semester 2
- Test results

The Semester 1 (EE405) portfolio is here: [Semester 1 site](https://sites.google.com/eng.pdn.ac.lk/e21103-fyp/home)

## Team

- Disanayaka A.M.R.M. (E/21/103)
- Delai A.M.R.A.N. (E/21/081)
- Lakshani M.B.N.W. (E/21/234)

## Supervisors

- Dr. Himal Suraweera, main supervisor
- Prof. Maheshi B. Dissanayake, co-supervisor
- Dr. S.H.N.P. de Silva, co-supervisor

## Credits

Website font: Mona Sans, SIL Open Font License (see `fonts/LICENSE.txt`).
