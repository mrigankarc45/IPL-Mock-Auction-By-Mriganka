# Put this folder online for free

The quickest free public setup for this app is a Render Node web service connected to a GitHub repository.

## First upload

1. Extract `gully-auction-online.zip`.
2. Create a GitHub repository.
3. Upload the extracted files so `render.yaml`, `server.js`, `index.html`, and `package.json` are at the repository root.

## Update the live site later

1. Extract the newest project ZIP.
2. In the same GitHub repository, replace the changed files (usually `index.html`) with the updated copies.
3. Commit the changes to the branch linked to Render, usually `main`.
4. Render automatically rebuilds after the commit when auto-deploy is enabled. If it does not, open the Render service's **Deploys** page and choose **Manual Deploy → Deploy latest commit**.

The website URL stays the same. Keep `render.yaml`, `server.js`, and `package.json` at the repository root.

## Deploy on Render

1. Sign in to Render with GitHub.
2. Choose **New → Blueprint** and select the repository.
3. Review the service named `gully-auction` and click **Apply**.
4. Wait for the first deploy to finish. Render will give you a URL ending in `onrender.com`.

The included `render.yaml` configures the Node service. No paid add-ons or API keys are needed.

## Play with friends

Open the `onrender.com` URL. One person creates a room and shares its six-character code. Friends open that same URL and enter the code under **Join room**.

The team badges load from the IPL documents host. If a logo image cannot load, the app shows that team's abbreviation in its place.

## Free-tier limits

Render's free web services sleep after 15 minutes without incoming traffic, can take about a minute to wake, and can restart. The app currently keeps rooms in server memory, so a server restart clears active rooms. Keep everyone's auction page open during play, and treat the free deployment as a prototype for casual games rather than durable storage.

Render's official free service information: https://render.com/docs/free
