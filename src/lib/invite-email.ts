// The invitation email. Built with tables and inline styles only: that's what
// survives being pasted into Gmail and displayed by other mail apps.
import type { InviteDetails } from "@/lib/invite";

const C = {
  cream: "#fbf6ea",
  paper: "#fffdf7",
  ink: "#26301f",
  sageDark: "#384529",
  sage: "#4c5c3a",
  sageSoft: "#7c8f63",
  line: "#e3d3a6",
  gold: "#a87d1c",
  goldSoft: "#d9bd72",
};
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";

function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const row = (content: string, style = "padding:0 24px;") =>
  `<tr><td align="center" style="${style}">${content}</td></tr>`;

const eyebrow = (text: string, color = C.gold) =>
  `<p style="margin:0 0 10px;font-family:${SANS};font-size:11px;font-weight:bold;letter-spacing:4px;text-transform:uppercase;color:${color};">${esc(text)}</p>`;

const para = (text: string, extra = "") =>
  `<p style="margin:0;font-family:${SERIF};font-size:16px;line-height:1.75;color:${C.sage};${extra}">${esc(text)}</p>`;

const ornament = row(
  `<span style="font-family:${SERIF};font-size:15px;color:${C.goldSoft};letter-spacing:6px;">&#8212;&#8212;&#8212; &#10087; &#8212;&#8212;&#8212;</span>`,
  "padding:30px 24px;"
);

const link = (href: string, text: string) =>
  `<a href="${esc(href)}" style="color:${C.sage};text-decoration:underline;">${esc(text)}</a>`;

const button = (href: string, text: string, filled = true) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;"><tr><td align="center" bgcolor="${filled ? C.sageDark : C.paper}" style="background-color:${filled ? C.sageDark : C.paper};border:1px solid ${filled ? C.sageDark : C.goldSoft};border-radius:40px;"><a href="${esc(href)}" style="display:inline-block;padding:15px 36px;font-family:${SANS};font-size:12px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;text-decoration:none;color:${filled ? C.cream : C.sageDark};">${esc(text)}</a></td></tr></table>`;

export function renderInviteEmail(d: InviteDetails) {
  const mixed = d.groups.length > 1;

  const groups = d.groups
    .map((g) => {
      const schedule = g.schedule
        .map(
          (s) =>
            `<tr><td align="right" style="width:46%;padding:5px 14px 5px 0;font-family:${SERIF};font-size:15px;color:${C.gold};">${esc(s.time)}</td><td align="left" style="padding:5px 0 5px 14px;border-left:1px solid ${C.line};font-family:${SERIF};font-size:15px;color:${C.sageDark};">${esc(s.title)}</td></tr>`
        )
        .join("");
      return (
        row(
          eyebrow(mixed ? g.title : "Invited with love") +
            g.names
              .map(
                (n) =>
                  `<p style="margin:0;font-family:${SERIF};font-size:23px;line-height:1.5;font-style:italic;color:${C.sageDark};">${esc(n)}</p>`
              )
              .join("") +
            para(g.arrival, "margin-top:12px;font-size:15px;")
        ) +
        row(
          `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:20px;">${schedule}</table>`
        ) +
        ornament
      );
    })
    .join("");

  const html = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="${C.cream}" style="background-color:${C.cream};"><tr><td align="center" style="padding:24px 10px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;background-color:${C.cream};">
<tr><td align="center" style="padding:0;"><a href="${esc(d.links.invite)}"><img src="${esc(d.links.gif)}" width="600" alt="Your invitation to the wedding of ${esc(d.coupleNames)}. Tap to open." style="display:block;width:100%;max-width:600px;height:auto;border:0;" /></a></td></tr>
${row(button(d.links.invite, "Open your invitation"), "padding:18px 24px 0;")}
<tr><td style="padding:34px 0 0;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="${C.paper}" style="background-color:${C.paper};border:1px solid ${C.line};">
<tr><td style="padding:8px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border:1px solid ${C.goldSoft};">
${row(
  `<p style="margin:0 0 18px;font-family:${SERIF};font-size:19px;font-style:italic;color:${C.sageDark};">Dear ${esc(d.greetingNames)},</p>` +
    para(d.inviteLine),
  "padding:44px 24px 0;"
)}
${
  d.roomCallout
    ? row(
        `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td align="center" bgcolor="${C.cream}" style="background-color:${C.cream};border:1px solid ${C.goldSoft};padding:16px 18px;">${para(d.roomCallout, `font-weight:bold;color:${C.sageDark};`)}</td></tr></table>`,
        "padding:24px 24px 0;"
      )
    : ""
}
${ornament}
${row(
  eyebrow("The wedding of") +
    `<p style="margin:0;font-family:${SERIF};font-size:42px;line-height:1.15;font-style:italic;color:${C.sageDark};">${esc(d.coupleNames)}</p>` +
    `<p style="margin:22px 0 0;font-family:${SERIF};font-size:21px;color:${C.ink};">${esc(d.dateLine)}</p>` +
    `<p style="margin:12px 0 0;font-family:${SERIF};font-size:18px;color:${C.sageDark};">${esc(d.venueName)}</p>` +
    para(d.venueAddress, "font-size:14px;") +
    `<p style="margin:10px 0 0;font-family:${SANS};font-size:13px;color:${C.sageSoft};">${link(d.links.directions, "Get directions")} &nbsp;&middot;&nbsp; what3words ${esc(d.what3words)}</p>` +
    `<p style="margin:18px 0 0;font-family:${SANS};font-size:11px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;color:${C.gold};">Dress code &nbsp;&middot;&nbsp; ${esc(d.dressCode)}</p>`
)}
${ornament}
${groups}
${row(
  eyebrow(d.roomNote ? "Two things to do" : "Kindly reply") +
    `<p style="margin:0 0 22px;font-family:${SERIF};font-size:22px;color:${C.sageDark};">by ${esc(d.rsvpDeadline)}</p>` +
    (d.roomNote ? para("1. Reply to your invitation", `margin-bottom:14px;color:${C.sageDark};`) : "") +
    button(d.links.rsvp, "RSVP online") +
    `<p style="margin:22px 0 6px;font-family:${SANS};font-size:12px;color:${C.sageSoft};">Your private RSVP code</p>` +
    `<p style="margin:0;font-family:${SERIF};font-size:24px;letter-spacing:7px;color:${C.ink};">${esc(d.code)}</p>` +
    para("Tell us who's coming, your meal choices, any allergies or access needs, and a song to get you dancing.", "margin-top:14px;font-size:14px;")
)}
${
  d.roomNote
    ? row(
        para("2. Book your room", `margin-bottom:10px;color:${C.sageDark};`) +
          para(d.roomNote, "margin-bottom:20px;font-size:15px;") +
          button(d.links.stay, "Book your room"),
        "padding:30px 24px 0;"
      )
    : ""
}
${ornament}
${row(eyebrow("Good to know") + d.goodToKnow.map((t) => para(t, "margin-bottom:8px;font-size:14px;")).join(""))}
${row(
  button(d.links.googleCalendar, "Add to calendar", false) +
    `<p style="margin:14px 0 0;font-family:${SANS};font-size:12px;color:${C.sageSoft};">${link(d.links.calendarFile, "Apple or Outlook calendar")}</p>`,
  "padding:26px 24px 0;"
)}
${row(
  para("With all our love,", "font-style:italic;") +
    `<p style="margin:6px 0 0;font-family:${SERIF};font-size:30px;font-style:italic;color:${C.sageDark};">${esc(d.coupleNames)}</p>`,
  "padding:34px 24px 44px;"
)}
</table></td></tr></table></td></tr>
${row(
  `<p style="margin:0;font-family:${SANS};font-size:13px;line-height:2;color:${C.sageSoft};">${link(d.links.website, "Our wedding website")} &nbsp;&middot;&nbsp; ${link(d.links.travel, "Travel")} &nbsp;&middot;&nbsp; ${link(d.links.stay, "Where to stay")} &nbsp;&middot;&nbsp; ${link(d.links.faqs, "FAQs")}</p>` +
    `<p style="margin:8px 0 0;font-family:${SANS};font-size:12px;color:${C.sageSoft};">Questions? Just reply to this email.</p>`,
  "padding:24px 24px 8px;"
)}
</table></td></tr></table>`;

  const text = [
    `Dear ${d.greetingNames},`,
    d.inviteLine,
    `The wedding of ${d.coupleNames}\n${d.dateLine}\n${d.venueName}, ${d.venueAddress}\nDress code: ${d.dressCode}`,
    ...d.groups.map((g) => `${g.title}: ${g.names.join(", ")}\n${g.arrival}`),
    d.roomCallout,
    `Please RSVP by ${d.rsvpDeadline}: ${d.links.rsvp}\nYour private code: ${d.code}`,
    d.roomNote && `${d.roomNote}\nBook your room: ${d.links.stay}`,
    d.goodToKnow.join("\n"),
    `Open your invitation: ${d.links.invite}`,
    `With all our love,\n${d.coupleNames}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return { subject: d.subject, html, text };
}
