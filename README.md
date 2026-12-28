# Put this folder online for free

The quickest free public setup for this app is a Render Node web service connected to a GitHub repository.

## 1. Put the app in GitHub

1. Extract `gully-auction-online.zip`.
2. Create a GitHub repository.
3. Upload the extracted files so `render.yaml`, `server.js`, `index.html`, and `package.json` are at the repository root.

## 2. Deploy on Render

1. Sign in to Render with GitHub.
2. Choose **New → Blueprint** and select the repository.
3. Review the service named `gully-auction` and click **Apply**.
4. Wait for the first deploy to finish. Render will give you a URL ending in `onrender.com`.

The included `render.yaml` configures the Node service. No paid add-ons or API keys are needed.

## 3. Play with friends

Open the `onrender.com` URL. One person creates a room and shares its six-character code. Friends open that same URL and enter the code under **Join room**.

## Free-tier limits

Render's free web services sleep after 15 minutes without incoming traffic, can take about a minute to wake, and can restart. The app currently keeps rooms in server memory, so a server restart clears active rooms. Keep everyone's auction page open during play, and treat the free deployment as a prototype for casual games rather than durable storage.

Render's official free service information: https://render.com/docs/free
