# iCrack Carmarthen Chrome extension (v1.0.0)

A small toolbar popup for customers: Call the shop, Get a quote, Directions,
links to every repair page, student discount, sell your device, address,
opening hours, and a live "Open now / Closed" badge in UK time.

It asks for NO permissions and collects NO data. Links carry UTM tags
(utm_source=chrome-extension) so visits show up in Google Analytics under
Acquisition > Traffic acquisition > Session source.

## 1. Try it on your own computer (2 minutes)
1. Unzip icrack-chrome-extension.zip to a folder (for example Documents/icrack-extension).
2. In Chrome, go to chrome://extensions
3. Turn on "Developer mode" (top right).
4. Click "Load unpacked" and pick the unzipped folder (the one containing manifest.json).
5. Click the puzzle-piece icon in the toolbar and pin "iCrack Carmarthen".

## 2. Publish on the Chrome Web Store
1. Go to https://chrome.google.com/webstore/devconsole and sign in with the shop's Google account.
2. Pay the one-time US$5 developer registration fee and verify the email.
3. Click "New item" and upload icrack-chrome-extension.zip (the zip itself, not the folder).
4. Store listing tab: paste the text from store-listing.txt, pick category "Tools"
   (or "Shopping"), language English (UK). Upload the 128x128 icon
   (icons/icon128.png) and at least one screenshot 1280x800 or 640x400.
5. Privacy tab: single purpose = "Quick access to iCrack Carmarthen's repair
   services, phone number and opening hours". No permissions are used.
   Data usage: tick that you do not collect user data. Privacy policy URL:
   your site's privacy page (or the contact page if you have none).
6. Distribution: Public, all regions (or UK only). Submit for review.
   Reviews usually take a few days.

## 3. Updating later
Edit the files, raise "version" in manifest.json (e.g. 1.0.1), zip the folder
contents again, and upload the new zip on the same item in the dev console.
Phone number, hours and links live in popup.html and popup.js.
