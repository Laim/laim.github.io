const url = 'https://gaming.laim.scot/api/v1/profile/now-playing/external'

async function GetJson(url) 
{
    const response = await fetch(url);

    // check if we're returning 202
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${url}`);
    }

    // check for non-json response
    const type = response.headers.get('content-type') ?? '';
    if(!type.includes('application/json'))
    {
        const text = await response.text();
        throw new Error(`expected json response, got ${type}: ${text.slice(0, 15)}...`)
    }

    // valid json, so we gud
    return response.json();
}

async function Get(url)
{
    try 
    {
        const data = await GetJson(url);
        
        if(data.inGame == false)
        {
            console.log("Laim not playing a game, no data to return.")
            return;
        }

        // in game so get our data
        //console.log(data);

        // timestamp
        const tooltipEl = document.querySelector('#gls-game-start-time-tooltip');
        const utc = data.startTrackingTime.endsWith('Z') ? data.startTrackingTime : `${data.startTrackingTime}Z`;

        tooltipEl.dataset.utc = utc;
        formatLocalTime(tooltipEl);

        // game name
        document.getElementById('gls-game-name').innerText = data.gameName;
        document.getElementById('gls-game-name').href = 'https://gaming.laim.scot/game/' + data.gameSlug;

        // cover art
        document.getElementById('gls-game-cover-art').src = data.coverArtPath;

        // display the card
        document.getElementById('gls-nowplaying').classList.remove('d-none');

    } 
    catch (err)
    {
        console.log("GLS API Unavailable");
    }
}

Get(url);