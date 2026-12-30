# Put CatGPT online

The account holder for the API usually needs to be 18 or over. If that isn't you, ask an adult to do steps 1 and 3.

1. Create a free API key at https://console.groq.com/keys.
2. Unzip this folder. Create a GitHub repository and upload everything inside the folder, keeping the subfolders.
3. In Netlify, add a new project by importing that repository. Add an environment variable named GROQ_API_KEY with your key. (The name CatGPTea also works.)
4. Deploy (if you added the key afterwards, deploy again). Open your site and send a message.

Notes
- Never put the API key in index.html or on GitHub.
- Dragging the folder onto Netlify may not set up the server function, so use the GitHub route.
- Each visitor is limited to 10 messages a minute. Groq's free plan also has daily limits shared by all visitors.
- The compliment names are visible to everyone. Edit them in public/index.html if anyone hasn't agreed.
