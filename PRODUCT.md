# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: developers and IT students in and around Karlovac (about 40 km) who are deciding whether to come to the next meetup, and want to know what it is, when it is, and who goes.

Secondary, in this order of weight:

- people who could give a talk, host a meetup in their space, or run an unconference session;
- local companies, as employers developers might look for and as possible sponsors or venues;
- the organizer team, who use the handbook and runbooks to run events.

## Product Purpose

The site is the home of Karlovac Developers, the city's developer meetup, and is growing into the hub of the local IT scene: events, talks and slides, a job wall, a directory of IT companies around Karlovac, and the people who speak and organize. Success is locals turning up, coming back, and stepping up to speak or host.

## Positioning

Karlovac's own developer group, running since 2017: free entry, run by volunteers, real people talking about what they actually build, with no sales pitches. The meetup is the heart; the site gathers the rest of the local IT scene (jobs, companies, people) around it. A group from another city cannot truthfully claim either.

## Operating Context

- Events and RSVPs live on Meetup (meetup.com/karlovac-developers-meetup), which is the source of truth. The site reads Meetup's public iCal feed at build time and links to Meetup for sign-up and venue details.
- The group also talks in a WhatsApp group.
- Organizers keep a private Google Sheet with fuller company and people data; only public business data reaches the site.
- The site is under heavy development and says so in a site-wide banner.

## Capabilities and Constraints

- Croatian first at `/`, an English twin at `/en/`; every interface text exists in both languages.
- Static Astro site on GitHub Pages, built and deployed by GitHub Actions. No analytics or third-party trackers.
- Privacy: only public business data. People (speakers, organizers) appear only with their consent and are removed on request; no personal names or emails gathered from elsewhere. Companies can ask for a fix or removal.
- Mock content is allowed while the site fills up, but is always marked as an example and never uses a real person, venue or company.
- Forms for posting jobs, adding companies and signing up as a speaker are planned (Google Forms); until they exist, their buttons show as disabled examples.

## Brand Commitments

- Name: Karlovac Developers.
- Voice: plain, friendly, direct; no sales talk.

## Evidence on Hand

- Real: past events imported from Meetup (`src/content/events/`), photos from Meetup in the home carousel, venues, the AImo talk deck (`public/slides/`), the companies directory (`src/data/companies.json`, public sources only), group stats (50+ meetups, since 2017, 200+ Meetup members).
- Mock, to be replaced: speakers, organizers, authors, blog posts, testimonials and job postings marked "Primjer". Do not present them, or invent new ones, as real.

## Product Principles

1. Get a local to the next meetup: when it is and how to sign up are never more than a glance away.
2. Meetup stays the source of truth for events; the site links there rather than copying it.
3. Both languages, always: nothing ships in only one.
4. People's data stays theirs: consent first, public business data only.
5. Honest about being early: examples are labelled, unfinished parts say so.
