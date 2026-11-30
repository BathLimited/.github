<!-- This is the page at github.com/BathLimited. The plate at the top and the sign-off at the foot are cut from the mark by scripts/cut-profile-art.mjs; recut them there, don't edit the SVGs. The diagram and the map only draw on github.com itself, so check a change there, in both colour modes. -->

<p align="center">
  <a href="https://bath.limited">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="circus-on-ink.svg">
      <img src="circus-on-paper.svg" alt="The Bath Limited mark: the Circus in Bath, its three streets and the garden at its middle, drawn on rings to the golden ratio and turned to lie north." width="100%">
    </picture>
  </a>
</p>

<h1 align="center">Built to be inherited.</h1>

<p align="center">We build and look after the web applications, data, cloud platforms and devices your organisation runs on. When we’re done we hand it all over, written down, so whoever comes next can carry on without us.</p>

<p align="center">We’re in Batheaston, and come to you in Bath, Bristol and Cardiff.<br>Anywhere else in the UK, we work over a shared screen.</p>

## What we do

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://bath.limited/websites/">Websites & web apps</a></h3>
      <p>Your website, and the web application you can’t buy off the shelf, from the first sketch to running live. Then we show your people how to keep it up to date themselves.</p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://bath.limited/data/">Data, APIs & AI</a></h3>
      <p>The data you already hold, joined up from systems that don’t talk to each other and put where your people can use it, with assistants that answer from your own documents.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://bath.limited/cloud/">Cloud & Microsoft 365</a></h3>
      <p>When we migrate an organisation, it’s usually over a weekend. Staff go home on a Friday and come back on Monday to find their email, files and phone numbers where they left them.</p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://bath.limited/devices/">Device management</a></h3>
      <p>If it’s plugged in, we probably know how to look after it. A new laptop can go straight from the supplier to someone’s front door, ready once they sign in.</p>
    </td>
  </tr>
</table>

## How we start

Tell us what you need and, if you’re happy to, introduce us to the people who use the kit every day. We’ve no favourite platform, and if what you’ve got already does the job, we’ll say so and leave it alone. You’ll have a price before we start.

## What we hand over

At the end of a job you get the code, and a licence to anything we don’t hand over outright, along with the accounts, the passwords and keys, and notes on why we did things the way we did. Nothing depends on us being around to keep it running. If a job can’t be done like that, we’ll tell you before we start.

> [!NOTE]
> Client work stays private to the client, so there’s no portfolio here. You can look at [bath.limited](https://bath.limited) itself, and [its colophon](https://bath.limited/colophon/) says how it’s made.

## How bath.limited is built

```mermaid
flowchart TB
  accTitle: How bath.limited is built and served
  accDescr: The site's repository deploys to Cloudflare Workers through GitHub Actions, a second repository sets the DNS and the edge with Terraform, and readers get bath.limited.
  repo["The site’s repository"] -- "every push to main,<br>and once a day" --> ci["GitHub Actions<br>builds, tests and deploys"]
  ci -- "wrangler deploy" --> edge["Cloudflare Workers<br>the pages as flat files,<br>and the small Workers behind them"]
  tf["A second repository<br>the DNS and the edge,<br>as Terraform"] -- "terraform apply" --> edge
  edge --> reader(["bath.limited"])
```

A client’s site is set out the same way, in a repository with its own deploy, and all of it goes to them at the end.

<details>
<summary><b>For machines</b>: llms.txt, every page as Markdown, the feeds and our key</summary>
<br>

| What | Where |
| :-- | :-- |
| A summary for assistants | [llms.txt](https://bath.limited/llms.txt) |
| Every page as Markdown | [index.md](https://bath.limited/index.md), and the rest beside their pages |
| The journal’s feeds | [RSS](https://bath.limited/rss.xml) · [JSON](https://bath.limited/feed.json) |
| Our card | [bath-limited.vcf](https://bath.limited/bath-limited.vcf) |
| Our OpenPGP key | by [Web Key Directory](https://bath.limited/.well-known/openpgpkey/hu/im4cc8qhazwkfsi65a8us1bc5gzk1o4p), and as an OPENPGPKEY record in DNS |
| Reporting a security problem | [security.txt](https://bath.limited/.well-known/security.txt), to [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116) |
| Who made it | [humans.txt](https://bath.limited/humans.txt) |

From a terminal, the front page comes back as text, and any page comes back as Markdown if you ask for it:

```sh
curl bath.limited
curl -H 'Accept: text/markdown' https://bath.limited/devices/
```

</details>

<details>
<summary><b>Where we are</b>: the registered office, on GitHub’s map</summary>
<br>

```geojson
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "Bath Limited",
        "address": "214 High Street, Batheaston, Bath BA1 7QZ"
      },
      "geometry": { "type": "Point", "coordinates": [-2.3234, 51.4045] }
    }
  ]
}
```

The same point is in DNS: `dig LOC bath.limited`.

</details>

## Get in touch

There’s no need for a brief; a line or two is plenty to start with. Use [the form](https://bath.limited/#contact), or email, ring or WhatsApp us, and we’ll usually reply within a working day. If all you’re after is a second opinion, that’s welcome too.

[bath.limited](https://bath.limited) · [Cymraeg](https://bath.limited/cy/) · hello [at] bath.limited · [01225 923923](tel:+441225923923) · [WhatsApp](https://wa.me/441225923923) · [Bluesky](https://bsky.app/profile/bath.limited)

> [!IMPORTANT]
> Found a security problem in something of ours? [SECURITY.md](https://github.com/BathLimited/.github/blob/main/SECURITY.md) says how to tell us, and how to encrypt it to us.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="sign-off-on-ink.svg">
    <img src="sign-off-on-paper.svg" alt="" width="100%">
  </picture>
</p>

<sub>Bath Limited is registered in England & Wales, [No. 14236546](https://find-and-update.company-information.service.gov.uk/company/14236546), at 214 High Street, Batheaston, Bath BA1 7QZ, and with the Information Commissioner’s Office as [ZB514571](https://ico.org.uk/ESDWebPages/Entry/ZB514571). Our PGP key is <code>D869 A7C6 C803 A4AC 6219 EF0F A0E0 A15A 3816 6B6D</code>. The site has no pixels, advertising or anyone else’s analytics. We count visits ourselves, and its one cookie remembers the language you chose. [The privacy statement](https://bath.limited/privacy/) has the rest.</sub>
