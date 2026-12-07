# Chrome Web Store listing: Elon Mask 2.0

Copy each field into the Developer Dashboard. Character limits are Google's.

## Store listing tab

**Name** (max 75)
Elon Mask: Hide, blur or rename Elon Musk

**Summary / short description** (max 132)
Filter Elon Musk out of the web. Hide, blur or rename mentions on any site, pause it anywhere. Private: nothing leaves your browser.

**Category:** Productivity → Tools (or "Social & Communication" if you prefer)
**Language:** English

**Detailed description**

The internet, minus one guy.

Elon Mask filters Elon Musk out of the websites you read. Pick how you want him handled and the page updates instantly.

THREE MODES
• Hide: removes posts, headlines and paragraphs that mention him, with a small "Show" pill if you're curious.
• Rename: swaps his name for anything you like. "Some Guy" is the default.
• Blur: blurs mentions and his photos. One click reveals them.

WORKS WHERE YOU SCROLL
On X, Reddit, YouTube, Facebook, LinkedIn, Bluesky, Threads, Google News and Hacker News it hides the whole post or video card, not just a line of text. It works on every other website too.

SMART, NOT TRIGGER-HAPPY
• Strict: only "Elon Musk" and @elonmusk.
• Smart (default): also lone "Musk" or "Elon", once the page has used his full name. Musk perfume is safe.
• Broad: every capitalised "Elon" and "Musk".

YOU'RE IN CONTROL
• Pause it on any site with one switch.
• See how many mentions were filtered on the toolbar icon.
• Turn it off and the page goes back exactly as it was. No reload.

PRIVATE BY DESIGN
Elon Mask runs entirely inside your browser. It collects no data, has no analytics, no accounts and makes no network requests. Your settings sync through your own Chrome profile.

NEW IN 2.0
A complete rebuild: new modes, whole-post hiding, smarter matching, per-site pause, a filtered count, a redesigned popup and a working on/off switch. Your old settings carry over.

Questions or a site it misses? https://elonmask.lol/support/

Elon Mask is an independent project and is not affiliated with, endorsed by or connected to Elon Musk, Tesla, SpaceX, X Corp. or any related company.

**Graphic assets** (all in `store/images/`)
| Field | File |
| --- | --- |
| Store icon (128×128, 96px artwork + 16px transparent padding) | `store-icon-128.png` |
| Screenshot 1 | `screenshot-hide-1280x800.png` |
| Screenshot 2 | `screenshot-rename-1280x800.png` |
| Screenshot 3 | `screenshot-blur-1280x800.png` |
| Screenshot 4 | `screenshot-sites-1280x800.png` |
| Screenshot 5 | `screenshot-privacy-1280x800.png` |
| Small promo tile (440×280) | `promo-small-440x280.png` |
| Marquee promo tile (1400×560) | `promo-marquee-1400x560.png` |

**Official URL:** https://elonmask.lol (verify the domain in Search Console to link it)
**Homepage URL:** https://elonmask.lol
**Support URL:** https://elonmask.lol/support/

## Privacy practices tab

**Single purpose description**
Elon Mask filters mentions of Elon Musk on web pages. The user chooses to hide, blur or rename them.

**Permission justifications**
- `storage`: Saves the user's settings (on/off, mode, replacement text, sensitivity, paused sites) and a per-tab count for the toolbar badge.
- Host permission (content script on `http://*/*` and `https://*/*`): Mentions can appear on any website, so the content script must read the page's text to find and filter them. All processing happens locally; no page content is stored or transmitted. Users can pause the extension per site.

**Remote code:** No, I am not using remote code.

**Data usage:** tick none of the data categories. Then certify all three:
- I do not sell or transfer user data to third parties, outside of the approved use cases.
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose.
- I do not use or transfer user data to determine creditworthiness or for lending purposes.

**Privacy policy URL:** https://elonmask.lol/privacy/

## Before you submit
1. Deploy the new website so the privacy policy URL is live.
2. Upload `elon-mask-2.0.0-chrome.zip` as a new package for the existing item (don't create a new item; the ID must stay `hepdnchbiknelagihklkjbailkjmddng`).
3. Check the pre-submission test results on the draft, then submit for review.
4. Distribution: keep Public, all regions.
