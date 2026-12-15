Lab 3

An interactive story map exploring Vancouver through sound recordings, photographs, and historical context.

(https://fyzou333-source.github.io/lab3_vancouver-sound-story/)

<img width="1557" height="913" alt="open" src="https://github.com/user-attachments/assets/d98fed65-0513-4ebf-ae14-dc7a7a203614" />


Project Workflow

The overall idea was inspired by another course that I’m currently taking GEOG 250, there was this activity of listening to sound clips then identify the actual location in Vancouver that I found interested, so I decided to apply that idea into a story map for this project. Then I adapted the FoldingSpace class story map template to create six chapters about the Downtown Eastside, Chinatown, Pacific Spirit Regional Park, Rogers Arena, Stanley Park, and Vancouver transit. The template provided the basic webpage structure, MapLibre map, and scrolling behaviour. I customized `config.js` and added HTML panels, photographs, and map styles to develop the chapters.

I used Maputnik to prepare the map styles and GeoJSON sources before uploading the exported JSON files to GitHub. The main style contains six representative sound locations. Additional chapter styles introduce four places in Chinatown and the two arenas associated with the Vancouver Canucks. Chapter settings control the map’s centre and zoom, while additional JavaScript displays the relevant information panels.

<img width="1554" height="915" alt="chapt1" src="https://github.com/user-attachments/assets/53fdc3ad-a433-495f-88b1-d699edac4136" />


Each chapter connects listening with a different way of exploring a place. The Downtown Eastside chapter includes photograph sliders comparing the Carnegie building and Hastings Street across different years. Chinatown has four clickable points with photographs, information, and visiting tips. Pacific Spirit Regional Park includes a scrolling panel about Musqueam perspectives on the park’s creation, alongside a CBC archival report.

<img width="1554" height="918" alt="chapt4" src="https://github.com/user-attachments/assets/6f7c3d00-f0b5-44c2-85e5-0236c9b8219c" />

For Rogers Arena, I created a slider that moves between Pacific Coliseum and General Motors Place, now Rogers Arena. It changes the map view, photograph, and information to explain the Canucks’ move between venues in 1995. Stanley Park has a historical information panel and an archival photograph, while the transit chapter displays a photograph of Waterfront Station.

Use of AI

I used ChatGPT throughout the project to help develop ideas, fix code, organise information, and troubleshoot problems. My goal was to create interactions that would have been difficult for me to build independently while keeping the map readable and connected to the course’s methods.

I made the decisions about the locations, recordings, photographs, and historical topics. I’ve also done tiny research in terms of Downtown Eastside’s history/images, places to go in Chinatown, news regarding the Pacific Spirit Park, timeline of the Canucks, and Stanley Park. I supplied coordinates from the location helper and links to the material I wanted to present. ChatGPT helped translate these choices into HTML, CSS, and JavaScript, including the photograph of the sliders and arena controls. It also helped draft descriptions and ensure the citations are correct and working

Particularly, I found that building an image slide that shows pictures from two different eras was hard and I did not know where to start with although I had the images and sources ready. Then I reached out to ChatGPT for the full design, after looking over the codes it returned I realized that the general workflow is to create a separate html that contains the entire panel with features that I wanted, then using the embed call to put it nicely onto the specific chapter in the story.

<img width="451" height="667" alt="Screenshot 2026-12-14 230016" src="https://github.com/user-attachments/assets/8dafda00-4ab3-4ed7-b6da-303cc05f8bb3" />




AI Collaboration and Decision Record
1. Choosing the project’s direction
I chose to create a Vancouver story map using six recordings supplied through the GEOG 250 Tapestry activity. ChatGPT helped organise the chapters and suggest ways to connect listening with geographical and historical context. I decided to include an opening overview before the six listening chapters. This introduces the relationships between the locations before moving into individual settings. The selected recordings do not represent all of Vancouver. Their precise recording positions and conditions have not been established.
2. Following the course workflow
I wanted to prepare sources and styles in Maputnik before uploading them to GitHub, following the course’s approach. ChatGPT helped double check the structure GeoJSON properties, map layers, and configuration code. When suggestions moved toward adding everything directly through webpage code, I redirected the workflow toward Maputnik. The resulting approach used Maputnik for mapped sources and styles, with config.js and additional HTML files handling chapter content and interactions. This mattered because I wanted the project to remain connected to methods I was learning in the course.
3. Showing representative locations
I supplied map centres and zoom levels using the location helper. ChatGPT helped me organized these values into the chapter configuration. We described the orange points as representative areas or venues rather than confirmed microphone positions. A precise-looking point could otherwise suggest more certainty than the recording information supports. This is particularly important for Waterfront Station, which represents the transit chapter without being a confirmed recording site.
4. Downtown Eastside photograph comparisons
I wanted photographs opposite the listening panel, with a slider allowing readers to compare older and later views. I selected two photograph pairs and supplied their source. Since I had no idea how to code that, ChatGPT generated the comparison page, slider behaviour, layout, and draft credits. The selected pairs show the Carnegie building in 1904 and February 2014, and Hastings Street from Carrall Street in 1915 and February 2014. The later photographs needed to be identified as 2014 rather than described as current. Differences in viewpoint and framing also mean the images are not precisely aligned comparisons. They do not establish what the recording location looked like when the audio was made.
5. Chinatown cultural places
I wanted four clickable locations with photographs, information, and visiting tips. I selected the Keefer Street parkade, International Village, Dr. Sun Yat-Sen Classical Chinese Garden, and Chinese Canadian Museum, then supplied coordinates, photographs, and source links. After I had my first version of coding done, ChatGPT helped me to check if there’s any eros. The four places were included in a Chinatown-specific map style so they would appear in the relevant chapter. The visiting tips introduce another way to explore the neighbourhood. However, event programmes, admission policies, and access conditions can change and should be checked with the relevant organisations.
6. Pacific Spirit and Musqueam perspectives
I chose Roshini Nair’s CBC article about Musqueam opposition to the park’s creation and asked for careful citation. I also supplied the CBC video’s embed code. Then I draft a paraphrased historical panel, organise its chronology, format attribution, and integrate the video. We used a summary and a link to the original article rather than reproducing the entire website. By adapting the way ChatGPT helped me to code the photograph comparison for the Downtown Eastside, I learned a faster way to designed an inform panel separately on a html then embed it back to the current chapter. The panel distinguishes Bill Amos’s archival reporting from April 23, 1989, from Nair’s retrospective published April 21, 2019. The short quotation is attributed to Gail Sparrow as quoted by Nair. This chapter introduces questions about land and authority that a forest recording cannot communicate by itself. It summarises a particular source rather than providing a comprehensive account of Musqueam history or current land agreements.
7. Developing the arena interaction
I considered historical Canucks logos, an attendance visualisation, and a slider. An attendance visualisation would have required suitable historical data, so I chose to connect the Canucks’ two NHL home venues instead. I supplied photographs, historical material, and the Pacific Coliseum map location. ChatGPT helped develop a two-position slider  that changes the map view, photograph, and information. An important correction was distinguishing Pacific Coliseum from Rogers Arena. They are different buildings, and the Canucks’ move in 1995 connects them. The historical photograph of Coliseum construction should not be presented as an earlier version of Rogers Arena. The slider concerns venue history. It does not establish the event or date captured in the Rogers Arena recording.
8. Stanley Park historical information
I supplied the UBC Library article and archival entrance photograph, including the catalogue metadata. ChatGPT once again double checked the information panel, format the image credit, and connect its visibility to the chapter that I drafted. The photograph’s uncertain catalogue date, “[between 1930 and 1940?],” was preserved, and its creator was identified as unknown. This avoids replacing uncertainty with an unsupported definite year. The catalogue also includes a licence statement and an additional rights notice. Attribution does not itself resolve permission for further reuse.
9. Simplifying Waterfront
I decided to display a photograph without adding another interactive feature. I selected the Waterfront Station exterior image from TourbyTransit. This decision kept the chapter simpler. Additional controls were not necessary for every location, and a photograph could support the listening question without further complexity. Waterfront remains a representative transit setting rather than a confirmed recording location.
10. Debugging and testing
Problems discussed during development included broken JavaScript strings, nested event listeners, missing panels, and interactions running before a map style was ready.
I tested the published map and reported problems using screenshots, descriptions, and code excerpts. ChatGPT suggested corrections and performed syntax checks on some configurations. The process showed that syntax checks can identify certain coding errors but cannot establish that an interaction displays correctly. Publishing delays also complicated interpretation of whether changes had taken effect. The project was primarily developed for desktop viewing. Comprehensive testing across devices and browsers was not completed.
Final reflection
AI assistance expanded what I could attempt, especially when connecting several types of interaction within one story map. However, generating more code also created more opportunities for errors and increased the work needed to understand and maintain the project. The strongest results came from specific requests, clear source material, and repeated testing. I also needed to limit the design when additional complexity did not serve the chapter. The project reinforced that visual polish does not establish accuracy. Coordinates, dates, captions, and historical claims require attention even when their presentation looks convincing. 


