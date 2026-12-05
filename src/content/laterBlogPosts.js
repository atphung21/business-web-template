const author = {
  name: "Andy Trinh Phung",
  jobTitle: "Lead Full-Stack Software Engineer",
  locality: "Santa Ana",
  bio: "Andy Trinh Phung is a Lead Full-Stack Software Engineer and technology consultant based in Santa Ana, CA. Through ATP Consulting Services, he helps local businesses bridge the gap between their operations and modern web technologies to drive measurable growth.",
};

/**
 * Handwritten posts from November–December 2026.
 * Published by spreading this array into `blogPosts`.
 */
export const laterBlogPosts = [
  {
    slug: "how-to-set-up-and-optimize-a-google-business-profile",
    title: "How to Set Up and Optimize a Google Business Profile",
    seoTitle: "How to set up a Google Business Profile",
    section: "Local SEO",
    description:
      "Set up a Google Business Profile for a shop with a public door: claim it, pick a category, add real photos, and keep the listing matched to your website.",
    date: "2026-11-10",
    author,
    cta: "If the listing and the website disagree, bring both to a free consultation. The useful first step is the name, the hours, and the page the listing points to.",
    relatedHeading: "Related notes",
    relatedIntro:
      "The listing is half of local search. These notes cover the service-area case, the page the listing should open, and a county-wide checklist.",
    upcoming: [
      {
        title: "Google Business Profile for a Service-Area Business",
        href: "/blog/google-business-profile-for-a-service-area-business",
      },
      {
        title: "What to Put on a Local Service Page",
        href: "/blog/what-to-put-on-a-local-service-page",
      },
      {
        title: "A Local SEO Checklist for Orange County Service Businesses",
        href: "/blog/local-seo-checklist-for-orange-county-service-businesses",
      },
    ],
    sections: [
      {
        paragraphs: [
          "People looking for a salon, a clinic, a restaurant, or a shop often decide from the map. They see a name, a star rating, a photo, the hours, and a button to call. That card is a Google Business Profile. It is free. For a business with a public door, it does as much work as the homepage, because many people never get past it.",
          [
            "This note is the setup for that kind of business: a place customers are invited to walk into. If you drive to the customer and the only address is a house you do not want on the internet, read ",
            {
              text: "Google Business Profile for a service-area business",
              href: "/blog/google-business-profile-for-a-service-area-business",
            },
            " first. That setup hides the street address and lists cities instead. Using the storefront setup for a house is how a pin ends up on a driveway.",
          ],
          "You can do the first pass yourself. The ongoing part is shorter than people expect. Once a month, check that the listing and the website still describe the same business.",
        ],
      },
      {
        heading: "1. Find the listing that is actually yours",
        paragraphs: [
          "Search the business name in Google Maps on a phone, the way a customer would. The right place may appear, with the right address. An old listing may appear instead, from a previous owner, a previous suite, or a customer who added the pin years ago.",
          "Claim the listing that matches the door. Open Google's business profile manager from Maps. The usual address is business.google.com. If another account already manages the listing, request access. Ask the previous owner, the landlord's web person, or whoever set the listing up which email is on the account, before you start a second profile.",
          "Verification is how Google checks that you represent the business. The account offers a method. Use that method. When the method is a postcard, it is mailed to the address on the listing, so the address has to be the real storefront before you request the code. A phone or email check only helps when Google offers it for that listing. Do not buy a shortcut, and do not open a second profile because the first one is taking a week. Two profiles split the reviews and leave customers looking at an empty twin of the real shop.",
          "If you find a duplicate after you are verified, make the name, address, and phone on the profile you control exact, and suggest an edit on the duplicate from the tools Google shows you. Another new listing does not repair the pair you already have.",
        ],
      },
      {
        heading: "2. Use the real name, one primary category, and hours you will keep",
        paragraphs: [
          "The name on the profile should be the name on the sign, the appointment card, and the invoice. A dental office named Bright Smile Dental stays Bright Smile Dental. It does not become Bright Smile Dental Best Dentist Irvine Emergency. The city belongs in the address. The service belongs in the category and in the services list. A name that does not match the sign reads like an ad. Google can suspend a listing when the name does not match the business a customer would recognize.",
          "Pick one primary category for the main thing you do. A nail salon is a nail salon, even if the book also has brow appointments. Add the extra work as an additional category only when you really offer it. A restaurant that also sells a jar of sauce should not switch its primary category to a grocery store because someone said that search was less crowded. The primary category is one of the ways the map decides which searches your card can honestly appear for. A pile of unrelated categories makes the card harder to trust.",
          "Hours are the hours a customer can visit, or the hours a person answers if you see people by appointment. If you close for lunch, say so. If Tuesday is a procedure day and the front desk is dark, the hours should say that. Before a holiday week, set special hours on the profile and change the sign on the door the same day. A listing that says open, on a door that is locked, is how you get the review about the locked door.",
          "Write a short description in ordinary sentences: what you do, who it is for, and the neighborhood or city. A person reads this on a phone, under the photos.",
        ],
      },
      {
        heading: "3. Photos, services, and the link people tap",
        paragraphs: [
          "Add photos you took of this business. The storefront from the sidewalk, so a first-time customer can recognize the door. The room they will sit in. The work, when the customer is comfortable being shown. The people, when they have agreed to be in the picture. A listing with only a logo, or only a stock photo of a salon that is not yours, looks unfinished. Customers who have been inside notice the stock photo on their own.",
          "Fill in the services you actually sell, in the words customers use when they call. Gel manicure, new-patient exam, lunch combo, brake inspection. A label like signature experience does not match a search, and it does not tell the person what they will get. If you publish a price, keep it current. A starting price, or a line that says the quote comes after a look, is more honest than a number from a menu you retired last spring.",
          [
            "The website button should open your site, on a page that explains the visit. A link to a Facebook profile, a link that errors, or a link to a placeholder is a dead end on the card where the person was ready to learn more. The phone number on the profile has to be the number in the header of the site. Open both on a phone and read them out loud. The page that link should land on is its own job. The note on ",
            {
              text: "what to put on a local service page",
              href: "/blog/what-to-put-on-a-local-service-page",
            },
            " covers the words, the area, and the call button. The profile gets the person to that page. The page has to finish the introduction.",
          ],
          "Attributes are the small facts under the listing: wheelchair entrance, women-owned, outdoor seating, appointment required. Turn on the ones that are true this month. An attribute is a promise.",
          "If the profile offers a message button or a booking link, use it only when someone will answer those messages, or when the booking link opens the real calendar. A button the staff ignores teaches the customer that they have a reservation you do not have on the book.",
        ],
      },
      {
        heading: "4. Reviews, questions, and a monthly pass",
        paragraphs: [
          "Ask customers who had a good visit for an honest review. The profile manager can give you a link to copy onto a receipt, a text, or a QR code at the desk. Ask while the visit is still fresh. Do not offer a discount, a free add-on, or an entry in a drawing in exchange for a star rating. The point of a review is that a stranger wrote it freely.",
          "Reply to the reviews you get. A thank-you can be one sentence, and it does not need a keyword stuffed into it. An unhappy review deserves a calm reply: you are sorry they had that experience, and here is how to reach the person who can fix it. Argue the details in public and the next reader remembers the argument, not the repair.",
          "Anyone can post a question on the listing. If they ask whether you take walk-ins, whether you validate parking, or whether you offer a specific service, answer it there. The answer sits beside the question for the next person who is deciding. Flag questions that are spam, or that describe a business that is not yours.",
          "The profile includes a simple performance view: calls, direction requests, and website clicks that started from the listing. Glance at it when you do the monthly pass. A month where direction requests rose and the phone did not is a reason to check the number on the card.",
          "The pass itself is short. Open the profile and the website on a phone. Read the name, the hours, the phone number, and the website link. Add one new photo if the place has changed. Answer anything new. That is the optimization. The card has to be true when someone is on the sidewalk, comparing you with the shop down the street.",
          [
            "Local search for a shop in Orange County, or for a shop anywhere customers start on the map, begins with this card. It is part of ",
            { text: "SEO and local visibility", href: "/services#seo" },
            " work: the profile, and the pages that should match it. If you are not sure you claimed the right listing, or the card and the site disagree, bring both to a free consultation. Call (714) 589-8280 or send a note through the ",
            { text: "contact page", href: "/contact" },
            ". You get a practical next step, and there is no obligation to hire anyone.",
          ],
        ],
      },
    ],
  },
  {
    slug: "what-a-small-business-website-should-cost",
    title: "What a Small-Business Website Should Cost",
    seoTitle: "What a small-business website should cost",
    section: "Websites",
    description:
      "What changes the price of a small-business website: pages, writing, photos, booking, and whether you own the site. How to compare two quotes.",
    date: "2026-11-17",
    author,
    cta: "Bring the job you actually need to a free consultation — a first site, a local-service site, a catalog, or a custom feature — and you should leave with a scope and an investment range.",
    relatedHeading: "Related notes",
    relatedIntro:
      "Price follows the job. These notes are about the pages and the path those pages have to earn.",
    upcoming: [
      {
        title: "What to Put on a Local Service Page",
        href: "/blog/what-to-put-on-a-local-service-page",
      },
      {
        title: "How to Turn Website Visitors into Calls and Form Leads",
        href: "/blog/how-to-turn-website-visitors-into-calls-and-leads",
      },
      {
        title: "How to Tell If Your Small-Business Website Is Working",
        href: "/blog/how-to-tell-if-your-website-is-working",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Owners ask what a website should cost before they ask what it should do. A single number would be easy to repeat, and it would be the wrong number for a lot of the people who heard it. A site that lists hours and a phone number is a different piece of work from a catalog, a booking calendar, or a set of service pages written so a nearby search has somewhere honest to land.",
          [
            "ATP Consulting Services does not publish one price for a website, because the quote is supposed to match the job. The ",
            { text: "questions on cost", href: "/faq" },
            " say the short version: it depends on scope, a starter site is the most affordable, a catalog or a custom build takes more, and a free consultation comes before a clear quote. This note is the list of things that move that quote, so you can see which ones are yours before the call.",
          ],
        ],
      },
      {
        heading: "1. Name the job, then look at a package",
        paragraphs: [
          [
            "The ",
            { text: "website packages", href: "/packages" },
            " are a plain way to sort the work. They are not a menu of decorations. Each one matches a way of selling.",
          ],
          "A Starter site is a first website. Typical pages are home, about, services, and contact, with a mobile layout, a form, your phone and hours, and basic on-page SEO so a search engine can tell what the business is. It fits a new practice or a one-person shop that needs to look established and be easy to reach.",
          "A Growth site is for a contractor, salon, clinic, restaurant, insurance agency, or similar local service. It adds real service pages, photo galleries, testimonials, a map, and local SEO, because the site is supposed to produce calls, form leads, and walk-ins. If customers find you on the map and then need a page that explains one job, this is the shape.",
          "A Catalog site is for a retailer, bakery, boutique, or anyone whose customers need to see items or a menu before they visit or call. Items sit in categories, photos do the explaining, and there is a way to inquire. Checkout can stay at the counter until you want it online.",
          "A Custom site is for online booking, a client portal, a member area, or a connection to software the office already runs. The price follows a written scope. It is not a larger Starter with a different label. If you can point at one of the four and say that is us, or narrow it to two, you already know more than a round number would have told you.",
        ],
      },
      {
        heading: "2. Pages, words, and pictures change the work",
        paragraphs: [
          "Two quotes that both say five pages can be different projects. Five pages that each explain a different service, with photos from real jobs, take more care than five pages that repeat one paragraph. The repeated version is also less useful to a customer, so it is a poor place to try to save the budget.",
          "Writing is part of the work. If you hand over clear notes — what you do, where you do it, how someone starts — the pages go faster. If the project includes a conversation and a full draft, that time belongs in the quote. Photos work the same way. Pictures from your phone, of the real shop and the real work, are often enough. A logo redraw, a photo shoot, or a menu that still has to be written is a different line. Ask which of those the number includes.",
          [
            "Pages that exist only to repeat one sentence with a new city name do not make the site more valuable. They create a cleanup later. Name the cities you actually serve, on the pages that describe the work, and stop there. The note on ",
            {
              text: "what to put on a local service page",
              href: "/blog/what-to-put-on-a-local-service-page",
            },
            " is the writing side of that decision: one page, one job, a way to call.",
          ],
        ],
      },
      {
        heading: "3. Some requests are a product, not a page",
        paragraphs: [
          "A contact form and a phone number belong on an ordinary small-business site. A few other requests are software, and software changes the price and the month after launch.",
          "Online booking means choosing a calendar, connecting it, and deciding who watches it on a busy day. Taking payment on the site means a processor, a plain explanation of what the person is paying for, and a habit for refunds. A login for existing clients, a portal, or a live feed of inventory is custom work. Each of those tools charges its own fee. That fee belongs to the company that runs the tool. A clear quote names the tool and says the subscription is separate, and that it continues after the site is live.",
          "If the office will not use the feature in the first month, leave it out of the first scope. A salon can launch with a phone number and a short form, then add booking when the front desk is ready to trust the calendar. Adding it later, on a site you own, is a normal second project. Building it before anyone will open it is how the first invoice gets larger than the business needed.",
          [
            "The same judgment applies to a rebuild. An outdated site does not always need to be thrown away. ",
            { text: "Website work", href: "/services#websites" },
            " can be a repair: a clearer first screen, a form that arrives, service pages you were missing. Say in the first conversation whether you are deciding between a rebuild and a fix. The quote should follow that answer.",
          ],
        ],
      },
      {
        heading: "4. Own the name, and separate the monthly work",
        paragraphs: [
          "The pages are the visible part. A few other decisions decide whether you control the result after the project ends.",
          "The domain name should be registered to the business, in an account you can log into, not only an account a contractor controls. If the relationship ends, you should still be able to renew the name and point it somewhere else. Hosting, and the certificate that puts the lock in the browser, have to be in place at launch. Website projects here include guidance on the domain, hosting, and that certificate. You keep ownership of the domain and the site.",
          "Ongoing search work, ads, email, or a maintenance retainer is optional after go-live. A build quote is not automatically a year of blog posts or a year of ads. If you want that help, it should be its own description of the work, with its own range. Mixing it into the build number makes two quotes impossible to compare.",
          "A low monthly fee from a website builder can look smaller than a project quote if you only look at this month. Ask two questions before you treat them as the same kind of price. If you leave the builder, can you take the site with you, or do you start over? And when the form stops sending, or you need a new service page, what is included? A monthly tool is a fair choice when those answers are acceptable. It is a weak comparison when the monthly fee is set next to a project fee as if they bought the same thing.",
        ],
      },
      {
        heading: "5. Line two quotes up on the same questions",
        paragraphs: [
          "When you have more than one proposal, read them against the same list. How many pages, and what is each page for? Who writes the words, and who supplies the photos? Is the Google listing part of the work, or only the website? Do you own the domain and the site when it is done? What does launch include: the form tested from a phone, the phone number checked against the listing, and a short walkthrough of how to change a paragraph? What is optional afterward, and what does that optional work actually consist of?",
          "A lower number that leaves out the writing, the photos, and the listing is not the same project as a higher number that includes them. A promise of unlimited pages, or unlimited SEO, is hard to compare with anything, because it does not say what will be delivered this month.",
          [
            "The free consultation is where this list becomes a scope. On this site it is booked as a 30-minute conversation, with no obligation. You should leave with a recommendation and, if you want to continue, an investment range tied to the work. Call (714) 589-8280 or use the ",
            { text: "contact page", href: "/contact" },
            ". If you already know which package is closest, say so in the first message. If you only know the problem — the phone is quiet, the site is old, customers cannot find the menu — say that. ",
            { text: "The consultation", href: "/services#consultation" },
            " is for sorting the problem before anyone talks about a build.",
          ],
        ],
      },
    ],
  },
  {
    slug: "local-seo-checklist-for-orange-county-service-businesses",
    title: "A Local SEO Checklist for Orange County Service Businesses",
    seoTitle: "Local SEO checklist for Orange County businesses",
    section: "Local SEO",
    description:
      "A local SEO checklist for Orange County contractors, salons, and clinics: the Google listing, service pages, reviews, and the details that should match.",
    date: "2026-11-24",
    author,
    cta: "If you want a second person to run this checklist on your listing and your site, the first consultation is free. It helps to say which Orange County cities you really serve.",
    relatedHeading: "Related notes",
    relatedIntro:
      "This checklist points at three longer notes: the storefront listing, the service-area listing, and the page a nearby search should land on.",
    upcoming: [
      {
        title: "How to Set Up and Optimize a Google Business Profile",
        href: "/blog/how-to-set-up-and-optimize-a-google-business-profile",
      },
      {
        title: "Google Business Profile for a Service-Area Business",
        href: "/blog/google-business-profile-for-a-service-area-business",
      },
      {
        title: "What to Put on a Local Service Page",
        href: "/blog/what-to-put-on-a-local-service-page",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Local SEO for a service business is a short list of facts that have to match. The Google listing, the website, and the person who answers the phone should describe the same company, the same hours, and the same cities. When those three disagree, the rest of the work is decoration.",
          "Orange County makes the geography specific. A plumber who works Santa Ana, Orange, Tustin, and Garden Grove is not the same map presence as a salon whose customers walk in from Huntington Beach, or a clinic that draws from Mission Viejo and Lake Forest. The county is not a phrase to paste under every page. It is the area you either drive, or you do not.",
          "This checklist is for contractors, salons, clinics, restaurants, insurance agencies, and other local services based here, and the same habits travel with a shop in any other county. You can do it on a phone, on a weekday morning, before you pay for ads.",
        ],
      },
      {
        heading: "1. The Google listing",
        paragraphs: [
          "Search your business name on a phone. Then search the main service plus the city of the shop, or the city you most want to be found in. You are looking for one listing you can log in and edit.",
        ],
        list: [
          "The name matches the sign, the card, and the invoice.",
          "One primary category matches the main job. Extra categories are services you really offer.",
          "The address matches the door customers use, including the suite. If customers do not visit you, the street address is hidden and the service area lists the cities you drive to.",
          "Hours match the door, including special hours before a holiday.",
          "The phone number is the one a person answers during those hours.",
          "The website link opens your site, on a page that loads, not a social profile.",
          "Photos are of this business, recent enough that the storefront still looks like that.",
          "Services use the names customers say on the phone.",
          "Reviews have a reply. Questions on the listing have an answer.",
        ],
        paragraphsAfter: [
          [
            "If any line fails, fix it before you look at page titles or any other item on this list. A heading on the website will not repair a listing that still shows last year's cell number. The storefront setup is written out in ",
            {
              text: "how to set up and optimize a Google Business Profile",
              href: "/blog/how-to-set-up-and-optimize-a-google-business-profile",
            },
            ". Trades that work from a truck should use ",
            {
              text: "the service-area version",
              href: "/blog/google-business-profile-for-a-service-area-business",
            },
            " instead, so the pin is not sitting on a house.",
          ],
        ],
      },
      {
        heading: "2. The website agrees with the listing",
        paragraphs: [
          "Read the header and the footer on a phone. The business name, the address, and the phone number should be the same characters as on the listing. A suite that appears in one place and not the other sends a person to the wrong lobby in a building in Irvine or Costa Mesa just as reliably as it does anywhere else. An old number left in the footer sends the call nowhere.",
          "The phone number should be a link, so a tap starts a call. The hours should sit near the address. If you publish a list of cities, it should be the same cities as the service area on the listing, written in sentences a person can read.",
          [
            "Each core service needs its own page if you want that service to be findable on its own. A homepage can introduce the company. It cannot also be the drain-cleaning page, the water-heater page, and the remodel page. What belongs on each of those pages — the work, how pricing works, the area, and the call — is in the note on ",
            {
              text: "local service pages",
              href: "/blog/what-to-put-on-a-local-service-page",
            },
            ".",
          ],
          "The form should arrive in an inbox someone opens. Send yourself a test from the phone and see where it lands, including the spam folder. A form that thanks the visitor and then disappears is a lost lead with a polite screen in front of it.",
        ],
      },
      {
        heading: "3. Write the area the way you actually drive it",
        paragraphs: [
          "The searches sound like a person talking. Electrician in Irvine. Pediatric dentist in Santa Ana. Hair salon near me, while the phone already knows it is in Costa Mesa. You do not need a separate page for every city in the county to be a real local business. You do need to be specific about where you work, and the page has to read as if you have been there.",
          "If you have a door, name the city of the door, and the detail that helps someone arrive. A line that names the street in Santa Ana and says parking is in the lot behind the building is local. A sentence that lists Anaheim, Irvine, Santa Ana, Huntington Beach, Newport Beach, Fullerton, Orange, Garden Grove, Mission Viejo, and surrounding areas is only a list. Use a city only when you will take that job, or welcome that visitor, this month.",
          "If you drive to the customer, name the cities inside a normal day's drive. North county and south county are different promises on a Tuesday with traffic. A page written for Laguna Niguel by copying an Irvine heading is easy for a customer to feel, because the landmarks are wrong. Say which route is yours.",
          "If the front desk answers in Spanish, Vietnamese, Korean, or another language, the site can say so in that language. Have a person who speaks it check the sentence before you publish it. Orange County has large communities that search and call in more than one language. A translated line helps when the office can continue the conversation. It creates a bad visit when it cannot.",
        ],
      },
      {
        heading: "4. The other places your name already appears",
        paragraphs: [
          "You do not need an account on fifty directories. You need the ones customers already open to agree with the website.",
          "Check the Google listing first. Then check any place you know people in your trade actually use. Yelp matters for a lot of restaurants and salons. A health-plan directory matters for a clinic. An insurer's locator matters for an agency. Apple Maps matters if a customer once sent you a pin that was a block off. The local chamber matters if you are a member and the listing is public. On each one, the name, the address, and the phone should match the site. Correct the old suite. If you cannot edit a listing you do not control, use the suggest-an-edit path that site offers, and write down the date you did it.",
          "Skip any offer that wants payment to submit the business to a hundred directories this afternoon. The useful directories are the ones a customer might see. The rest become old addresses you have to clean up next year.",
          "Reviews should come from real customers. Ask in person, after a finished job or a good appointment. Do not buy them, and do not have staff post reviews from their own phones as if they had hired the business. Reply on the Google listing, because that reply sits next to the hours on the map.",
        ],
      },
      {
        heading: "5. A morning check, before any ad budget",
        paragraphs: [
          "An ad can put the business at the top of a search for as long as the budget runs. It sends the click to the page and the phone number you already have. Spend the morning on the listing and the site first. Set a timer for half an hour and do only this.",
        ],
        list: [
          "Open the listing and the homepage. Compare the name, the phone, the hours, and the address.",
          "Tap the phone number on the site and confirm it is the line someone answers.",
          "Send the test form, then find the email.",
          "Open the one service page you most want to be found for. On the first screen, you should be able to say the service, the area, and how to call.",
          "Read the newest review. Reply if you have not.",
        ],
        paragraphsAfter: [
          [
            "When those pass, you have done the local work that makes later projects possible. Keyword research, more pages, and a decision about ads are the next conversation. That work sits under ",
            { text: "SEO and local visibility", href: "/services#seo" },
            ". If you want another person to run this list against your listing and your site, the first consultation is free. Call (714) 589-8280 or write through the ",
            { text: "contact page", href: "/contact" },
            ", and say which cities you actually serve. That detail saves the first ten minutes.",
          ],
        ],
      },
    ],
  },
  {
    slug: "how-to-turn-website-visitors-into-calls-and-leads",
    title: "How to Turn Website Visitors into Calls and Form Leads",
    seoTitle: "How to turn website visitors into calls and leads",
    section: "Websites",
    description:
      "Turn a phone visit into a call or a form lead: a clear first screen, one real phone number, a short form, and a same-day reply.",
    date: "2026-12-01",
    author,
    cta: "If people open the site and do not call, bring the page you wish they would finish to a free consultation. That page is the one to fix first.",
    relatedHeading: "Related notes",
    relatedIntro:
      "The path only works when the page, the form, and the follow-up agree. These notes go into each of those.",
    upcoming: [
      {
        title: "What to Put on a Local Service Page",
        href: "/blog/what-to-put-on-a-local-service-page",
      },
      {
        title: "What to Connect on a Professional Firm's Website",
        href: "/blog/what-to-connect-on-a-professional-firm-website",
      },
      {
        title: "How to Tell If Your Small-Business Website Is Working",
        href: "/blog/how-to-tell-if-your-website-is-working",
      },
    ],
    sections: [
      {
        paragraphs: [
          "A person on a phone is not traffic. They are in a parking lot, or on the couch after the dishwasher leaks, or comparing two clinics between appointments. They opened your site to decide whether to call. The page's job is to make that decision obvious and the call easy to place.",
          "This note is about that path: the first screen, the phone number, the form, and what your office does after they reach out. It fits contractors, salons, clinics, restaurants, insurance agencies, and retailers whose next step is a conversation or a visit. Being found still matters. A visit that lands on a confusing page does not become a booked job.",
        ],
      },
      {
        heading: "1. The first screen answers four questions",
        paragraphs: [
          "On a phone, the first screen is what they see before they scroll. A stranger should be able to answer four questions without hunting.",
          "Who is this? The business name, as text, not only inside a logo image. What do you do? One sentence, in the words a customer would use. Where? The city of the shop, or the cities you drive to if you go to the customer. How do they reach you? The phone number, visible, and a way to write if they cannot talk right now.",
          "A slideshow that fills the first screen, with the number buried under it, asks them to scroll before they can act. The story of the company can live further down. The first screen is for the person who is ready.",
          [
            "Run the same test on each service page, not only the homepage. Someone who searched for the service may never see the home page. The note on ",
            {
              text: "what to put on a local service page",
              href: "/blog/what-to-put-on-a-local-service-page",
            },
            " is about what those pages should say. This one is about making the next step obvious once the words are right.",
          ],
        ],
      },
      {
        heading: "2. One phone number, and the phone can dial it",
        paragraphs: [
          "Use the same number as the Google listing, the footer, the contact page, and the invoice. A second number for the website splits the calls and trains the office to ignore one of the lines.",
          "The number has to be a real link. On a phone, a tap should open the dialer with the number filled in. A number painted into a picture of a business card, a number trapped in a logo file, or a number that appears only after a long article will lose the person who was ready in the first few seconds.",
          "Put the number in the header so it stays available while they scroll, and make it large enough for a thumb. If you also want a call button, the button and the header should dial the same number. Put the hours beside it when the hours are short. A person who calls at 9 p.m., reaches a voicemail box that is full, and never hears back will tell that story to someone else.",
          "If you are on a job and cannot answer, the greeting should say what will happen, in a promise you can keep. Telling people to leave a message, and that you will call back by the end of the day, works when the day really includes that callback. The site cannot repair a callback that never comes. It can avoid promising an instant answer you do not have.",
        ],
      },
      {
        heading: "3. A form that asks for the callback",
        paragraphs: [
          "Some people will not call. They are at work, in a waiting room, or they want a record of what they asked. The form is for them. It is not the whole interview, and it is not a questionnaire about their life.",
          "Ask for a name, a phone number, and what they need. A city, a preferred time, or an email can sit there as optional. The button should say what they are requesting: a call back, a quote, a visit. Under the button, one sentence on timing that you will actually follow. Saying that you read messages on business days and call the same day is useful when it is true. A vague thank-you with no timing makes people send a second form, or call someone else while they wait.",
          "Every extra required field loses people who were on a phone with one hand. An insurance member number, a file upload, how they heard about you, and a paragraph about budget can wait until a person is talking to them. Collect what the first callback needs.",
          [
            "A law office, a clinic, or any practice that should not collect sensitive details in a general inbox should keep the form to contact information and the type of matter. The note on ",
            {
              text: "what to connect on a professional firm's website",
              href: "/blog/what-to-connect-on-a-professional-firm-website",
            },
            " goes further: the map, the phone, and a short intake the staff will read.",
          ],
          "Show them that the message arrived. A screen that only says success feels like a glitch. A sentence that says you have the message, and that you will call that number today, tells them whether to keep the afternoon open.",
          "The message has to land where a person looks. A shared inbox is a good landing place. A personal inbox that is full, or a form tool nobody opened after launch week, is not. Once a month, submit the form from your phone and confirm the email arrived. Check the spam folder any week you change the form.",
        ],
      },
      {
        heading: "4. Put proof next to the button",
        paragraphs: [
          "People call when they believe a real business will pick up and do the work. Put that proof near the action, on the same screen, not only on an about page they may never open.",
          "Use a photo of the real storefront, the real crew, or the real work. Add two or three short lines from real customers, with the names they are comfortable using, or a link to the reviews on your Google listing. Show the city and the hours. Lines such as licensed and insured, board-certified, or family-owned since a year you can stand behind belong on the page only when they are true.",
          "A row of logos from brands you do not represent, or a stock photo of a team that does not work there, works against you. In a local market, customers talk. The photo should survive someone walking in and looking around the room.",
          [
            "For a retailer or a restaurant, the proof is often the thing they came to see: the menu, the price range of the common order, the photo of the dish or the product. Hide that behind several taps and they leave for the place that showed it first. If you use a waitlist, a reservation link, or a delivery handoff, it has to be the one the staff honors. The restaurant note on ",
            {
              text: "waitlists, delivery, and reservations",
              href: "/blog/waitlists-delivery-and-reservations",
            },
            " is about choosing that one path and naming it the way the host stand already does.",
          ],
        ],
      },
      {
        heading: "5. Pick the action you want, then test it",
        paragraphs: [
          "A page can offer a call and a form. It gets clumsy when call, book, text, chat, email, a PDF, and a social feed are presented as equal choices. The visitor has to do the sorting you could have done in the office.",
          "Pick the action you want a ready customer to take, and make that the primary button. Let the form be the obvious second path. Put the gallery, the financing notes, and the driving directions where they can be found without competing with the phone number.",
          [
            "Read the page on a cellular connection, not only the office Wi-Fi. Count the taps from the first screen to a ringing phone, and from the first screen to a sent form. If either path is clumsy, fix the path before you add a chat bubble. Chat helps when a person is assigned to it. It is another ignored door when nobody is. ",
            { text: "Growth sites", href: "/packages" },
            " are built around this kind of path: service pages, a map, photos, and a clear way to call or write. A site that is already live, with thin calls, often needs a clearer first screen and a shorter form, which is a smaller job than a new design. ",
            { text: "Website work", href: "/services#websites" },
            " can start there.",
          ],
          [
            "If you want help telling a repair from a rebuild, bring the page to a free consultation. Call (714) 589-8280 or send it through the ",
            { text: "contact page", href: "/contact" },
            ". Say which page you wish more people would finish. That is the one to open first. Once the path is clear, the next question is whether those calls and forms are actually happening, which is the subject of ",
            {
              text: "how to tell if your website is working",
              href: "/blog/how-to-tell-if-your-website-is-working",
            },
            ".",
          ],
        ],
      },
    ],
  },
  {
    slug: "how-to-tell-if-your-website-is-working",
    title: "How to Tell If Your Small-Business Website Is Working",
    seoTitle: "How to tell if your small-business website is working",
    section: "Analytics",
    description:
      "How to tell if a small-business website is working, using the calls and forms you already get, plus Google Analytics and Search Console.",
    date: "2026-12-05",
    author,
    cta: "If the reports are installed and the numbers are hard to read, a free consultation is a practical way to line them up with the calls and forms you already get.",
    relatedHeading: "Related notes",
    relatedIntro:
      "A chart is easier to read after the page and the path are clear. These notes cover speed, the words on the page, and the call.",
    upcoming: [
      {
        title: "How to Turn Website Visitors into Calls and Form Leads",
        href: "/blog/how-to-turn-website-visitors-into-calls-and-leads",
      },
      {
        title: "Core Web Vitals for a Local Service Business",
        href: "/blog/core-web-vitals-for-a-local-service-business",
      },
      {
        title: "What to Put on a Local Service Page",
        href: "/blog/what-to-put-on-a-local-service-page",
      },
    ],
    sections: [
      {
        paragraphs: [
          "A website is working when the right people take the next step. They call, they send the form, they book, or they walk in because they found you online. A chart full of visits can sit next to that result. The same chart can sit next to a month in which nobody called. Visits are a clue. Conversations are the result.",
          "You do not need a large set of tools to see the difference. You need a sentence that defines a good lead for your business, a look at which pages people open, a look at which searches already find you, and a habit of counting the calls and forms you already receive. Google Analytics and Google Search Console are free tools from Google. The call history on the shop phone is free too. This note is how to use them together without turning Tuesday into a reporting project.",
        ],
      },
      {
        heading: "1. Write down what a result is",
        paragraphs: [
          "Do this before you open a chart. One sentence is enough, and it should sound like the front desk.",
          "For a contractor it might be a call or a form from someone in the cities you serve, about work you actually do. For a salon, a booking or a call for an appointment. For an insurance agency, a form about a policy you sell. For a shop or a clinic, a person who looked up the product or the visit and then called or came in.",
          "That sentence is the filter. A visit that leaves in a second, or a form that says hello and leaves no phone number, does not match it. A short, specific form from Garden Grove does, even when the chart for that day looks quiet.",
          "If you run ads, count those leads apart from the people who found you without paying for the click. Both can be worth having. They answer different questions, and blending them into one number makes a slow week look like a failure of the site, or a good ad look like proof that the pages are finished.",
        ],
      },
      {
        heading: "2. Analytics: which pages, and where the visits came from",
        paragraphs: [
          "Google Analytics records page openings on the site. Someone installs it once, on the site you own, and checks that visits are arriving. After that, the first report worth your time is the list of pages and how often each one was opened. The homepage will usually lead. The useful question is whether the service pages you care about appear on the list at all.",
          "The second question is where people came from. Ordinary sources are a Google search, a click from your Google listing, someone typing the address or using a bookmark, a social profile, or an ad. You are not trying to inflate every source. You are trying to see whether a stranger from search ever reaches the page that is supposed to earn the call.",
          "You can tell Analytics that a form submission, or a tap on the phone number, counts as a result. Google calls these key events. When that is set up, you can see how many of those actions happened, and on which pages. When it is not set up, count the inbox and ask the person who answers the phone. Do not invent a rate from the traffic chart.",
          "Read a month at a time. A small site moves with the weather, a holiday closure, one busy week of referrals, and whether you were on vacation. Comparing this month with last month, on the same pages, is enough to see a direction.",
          [
            "A score that claims to grade the site against other unnamed businesses is easy to misread. Use a number when it points at a specific page you can open on your phone. The note on ",
            {
              text: "Core Web Vitals",
              href: "/blog/core-web-vitals-for-a-local-service-business",
            },
            " stays on that scale: did the page show up, did the tap do anything, did the layout jump while they were trying to call.",
          ],
        ],
      },
      {
        heading: "3. Search Console: the searches that already find you",
        paragraphs: [
          "Google Search Console answers a different question, and it is also free. Analytics says someone opened a page. Search Console says which Google searches led to a click, and which pages received those clicks, when Google has enough data to show them.",
          "You add the site and prove you control it. Google offers a few ways to do that, often a record on the domain or a small file placed on the site. The person who can log into the domain account should be able to finish the step. Once data shows up, open the performance view and read the searches the way a customer would say them.",
          "A search that is simply your business name means people who already know you are finding the site. That is the site doing the job of a current phone book. Keep that working. It is a different job from being found by someone who has never heard the name.",
          [
            "A search that names a service and a city, and that leads to the right page, is the local result you wanted. If a service you care about never appears, check two ordinary causes before you reach for a theory about penalties. The page for that service may not exist. Or the page exists and talks around the work in different words than the customer uses. Closing that gap is the writing described in ",
            {
              text: "what to put on a local service page",
              href: "/blog/what-to-put-on-a-local-service-page",
            },
            ".",
          ],
          [
            "If the search appears, people click, and they still do not call, the page is receiving the visit and losing the decision. That is the path in ",
            {
              text: "how to turn visitors into calls and form leads",
              href: "/blog/how-to-turn-website-visitors-into-calls-and-leads",
            },
            ": the first screen, one phone number, and a short form.",
          ],
          "A new site, or a site that just gained real pages, can show very little in Search Console for a few weeks while Google recrawls what you published. An empty report in the first week is not a verdict. Check again once the pages have stayed up and are linked from the homepage.",
        ],
      },
      {
        heading: "4. Count what never enters the chart",
        paragraphs: [
          "The phone and the inbox are still the books of record. Keep a simple tally for one month, on paper or in a note on your phone. How many calls sounded like they started on the website or the map? How many form emails arrived with a real number and a job you do? How many of those did you call back, and how many became a booking or a visit?",
          "You will not catch every source. People rarely announce that they found you on Google unless you ask. Ask, in one sentence: how did you hear about us? Write down the answer. Over a month, that column is more honest than any single screen.",
          "The Google listing has its own small report of calls, direction requests, and website clicks that started on the map. Glance at it during the same half hour. A rise in direction requests is a good sign for a shop with a public door. It is a warning for a contractor whose pin still sits on a house customers were not invited to visit. Those are different businesses, and the listing should be set up as the right one of the two.",
          "The tools explain where interest started. The tally is what shows whether a callback actually happened.",
        ],
      },
      {
        heading: "5. The same half hour, once a month",
        paragraphs: [
          "Put a repeating half hour on the calendar. Do the same steps, then stop, so the review does not expand into a new project every time.",
        ],
        list: [
          "Count last month's forms, and how many you called back.",
          "Ask whoever answers the phone whether the calls were the right kind of work.",
          "In Analytics, note the top pages, and whether the main service pages are among them.",
          "In Search Console, note three searches you recognize and one you did not expect.",
          "Pick one change: a first sentence that names the service, a missing page, a form field you can remove, a wrong phone number, or a photo of a finished job.",
        ],
        paragraphsAfter: [
          "Make that one change. Do not rebuild the site because a line on a graph dipped for a week. If Analytics was never installed, or Search Console lives in an account nobody can find, that installation is the change for this month.",
          [
            "ATP Consulting Services sets up Google Analytics and conversion tracking as part of ",
            { text: "analytics and support", href: "/services#analytics" },
            ". A website project can include the basic setup at launch, so you are not starting the monthly habit from zero. If the tools are already there and the reports are hard to read, a free consultation is a reasonable way to walk through them against the calls and forms you have. Call (714) 589-8280 or use the ",
            { text: "contact page", href: "/contact" },
            ". Bring the sentence you wrote for what a result looks like. The rest of the conversation is easier when that sentence exists.",
          ],
        ],
      },
    ],
  },
];
