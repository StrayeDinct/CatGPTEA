# Put CatGPT online

The account holder for the API usually needs to be 18 or over. If that isn't you, ask an adult to do steps 1 and 3.

1. Create an API key at https://platform.claude.com, add a little credit and set a low monthly spending limit.
2. Unzip this folder. Create a GitHub repository and upload everything inside the folder, keeping the subfolders.
3. In Netlify, add a new project by importing that repository. Add an environment variable named ANTHROPIC_API_KEY with your key.
4. Deploy (if you added the key afterwards, deploy again). Open your site and send a message.

Notes
- Never put the API key in index.html or on GitHub.
- Dragging the folder onto Netlify may not set up the server function, so use the GitHub route.
- Each visitor is limited to 10 messages a minute. This does not cap total cost; your spending limit does.
- The compliment names are visible to everyone. Edit them in public/index.html if anyone hasn't agreed.
