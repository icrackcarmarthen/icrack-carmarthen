// iCrack Carmarthen popup. No data is collected or stored.
const SITE = "https://icrackcarmarthen.co.uk";
// UTM tags let you see visits from this extension in Google Analytics.
const UTM = "utm_source=chrome-extension&utm_medium=referral&utm_campaign=icrack-extension";

document.querySelectorAll("[data-path]").forEach((a) => {
  a.href = `${SITE}${a.dataset.path}?${UTM}`;
  a.rel = "noopener";
});

// Opening hours in UK time: Mon–Sat 9–18, Sun 10–17.
const HOURS = { 0: [10, 17], 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 18] };
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function ukNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, mins: Number(get("hour")) * 60 + Number(get("minute")) };
}

function fmt(h) { return h <= 12 ? `${h}am`.replace("12am", "12pm") : `${h - 12}pm`; }

const el = document.getElementById("status");
const { day, mins } = ukNow();
const [open, close] = HOURS[day];
if (mins >= open * 60 && mins < close * 60) {
  el.textContent = `● Open now · closes ${fmt(close)}`;
  el.className = "status open";
} else {
  let next = mins < open * 60 ? day : (day + 1) % 7;
  const label = next === day ? "today" : next === (day + 1) % 7 ? "tomorrow" : DAYS[next];
  el.textContent = `● Closed · opens ${label} at ${fmt(HOURS[next][0])}`;
  el.className = "status closed";
}
